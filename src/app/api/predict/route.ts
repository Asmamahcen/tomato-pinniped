import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Anthropic from "@anthropic-ai/sdk";
import { DISEASE_CLASSES } from "@/lib/diseases";

const PYTHON_SERVER_URL = process.env.PYTHON_MODEL_URL || "http://localhost:8000";

// ── HuggingFace plant-disease (fallback) ──────────────────────────────────────
const HF_PLANT_URL =
  "https://router.huggingface.co/hf-inference/models/linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification";

// ── Supabase ──────────────────────────────────────────────────────────────────
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// ── Types ──────────────────────────────────────────────────────────────────────
type OatResult = {
  id: string;
  label: string;
  labelEn: string;
  score: number;
  isHealthy: boolean;
  severity: string;
  color: string;
  icon: string;
  description: string;
  symptoms: string[];
  treatment: string[];
};

type PredictionResult = {
  top: OatResult;
  results: OatResult[];
  source: string;
};

function buildOatResult(id: string, score: number): OatResult | null {
  const d = DISEASE_CLASSES.find((c) => c.id === id);
  if (!d) return null;
  return {
    id: d.id,
    label: d.label,
    labelEn: d.nameEn,
    score,
    isHealthy: d.id === "healthy",
    severity: d.severity,
    color: d.color,
    icon: d.icon,
    description: d.description,
    symptoms: d.symptoms,
    treatment: d.treatment,
  };
}

// ── Claude Vision — analyse directe des maladies de l'avoine ─────────────────
const CLAUDE_PROMPT = `You are an expert plant pathologist specializing in oat (Avena sativa) fungal diseases.

Analyze this plant image and classify it into exactly one of these 7 categories:

1. healthy — Healthy oat plant. Uniform bright green leaves, no spots, pustules, or coatings.
2. crown_rust — Crown Rust (Puccinia coronata f. sp. avenae). Small orange-yellow oval pustules scattered on the upper leaf surface. Characteristic brick-orange color. Most common oat disease.
3. stem_rust — Stem Rust (Puccinia graminis f. sp. avenae). Larger dark reddish-brown elongated pustules mainly on stems and sheaths. Split/raised epidermis around lesions.
4. powdery_mildew — Powdery Mildew (Blumeria graminis). White-grey powdery/floury coating on leaf surfaces. Cottony appearance.
5. fusarium — Fusarium Head Blight (Fusarium graminearum). Premature bleaching of spikelets on still-green ears. Pink-orange mycelium visible between spikelets.
6. septoria — Leaf Blotch (Septoria avenae). Irregular elongated brown spots with darker edges. Tiny black dots (pycnidia) at the center of lesions. More numerous on lower leaves.
7. ergot — Ergot (Claviceps purpurea). Black-violet elongated sclerotia protruding from ears, replacing grains. Clearly larger than normal grains.

If the image does not clearly show an oat plant or plant leaves, still pick the most likely class based on visible symptoms.

Respond with ONLY a valid JSON object — no markdown, no explanation:
{"class":"crown_rust","confidence":0.87,"scores":{"healthy":0.02,"crown_rust":0.87,"stem_rust":0.03,"powdery_mildew":0.02,"fusarium":0.02,"septoria":0.03,"ergot":0.01}}`;

async function fetchClaudeVision(
  imageBuffer: Buffer,
  mimeType: string
): Promise<PredictionResult | null> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return null;

  try {
    const client = new Anthropic({ apiKey });

    const validMime = (
      ["image/jpeg", "image/png", "image/gif", "image/webp"].includes(mimeType)
        ? mimeType
        : "image/jpeg"
    ) as "image/jpeg" | "image/png" | "image/gif" | "image/webp";

    const base64Image = imageBuffer.toString("base64");

    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 256,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: { type: "base64", media_type: validMime, data: base64Image },
            },
            { type: "text", text: CLAUDE_PROMPT },
          ],
        },
      ],
    });

    const text = message.content[0].type === "text" ? message.content[0].text : "";

    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;

    const parsed = JSON.parse(jsonMatch[0]) as {
      class: string;
      confidence: number;
      scores: Record<string, number>;
    };

    const VALID_CLASSES = ["healthy", "crown_rust", "stem_rust", "powdery_mildew", "fusarium", "septoria", "ergot"];
    if (!VALID_CLASSES.includes(parsed.class)) return null;

    // Normalise scores so they sum to 1
    const rawScores = parsed.scores ?? {};
    const total = VALID_CLASSES.reduce((s, k) => s + (rawScores[k] ?? 0), 0) || 1;
    const results = VALID_CLASSES.map((id) =>
      buildOatResult(id, (rawScores[id] ?? 0) / total)
    ).filter(Boolean).sort((a, b) => b!.score - a!.score) as OatResult[];

    return { top: results[0], results, source: "claude-vision" };
  } catch {
    return null;
  }
}

// ── Mapping : label PlantVillage → classe avoine ───────────────────────────────
function mapLabelToOatClass(label: string): string | null {
  const l = label.toLowerCase();
  if (l.includes("healthy")) return "healthy";
  if (l.includes("common rust")) return "crown_rust";
  if (l.includes("cedar apple rust") || (l.includes("cedar") && l.includes("rust"))) return "stem_rust";
  if (l.includes("apple") && l.includes("rust")) return "stem_rust";
  if (l.includes("powdery mildew")) return "powdery_mildew";
  if (l.includes("late blight") || l.includes("early blight")) return "fusarium";
  if (l.includes("leaf mold") || l.includes("leaf mould")) return "fusarium";
  if (l.includes("esca") || l.includes("black measles")) return "fusarium";
  if (l.includes("target spot")) return "fusarium";
  if (l.includes("septoria")) return "septoria";
  if (l.includes("cercospora") || l.includes("gray leaf spot") || l.includes("grey leaf spot")) return "septoria";
  if (l.includes("northern leaf blight")) return "septoria";
  if (l.includes("leaf scorch")) return "septoria";
  if (l.includes("leaf spot") || l.includes("leaf blight")) return "septoria";
  if (l.includes("black rot")) return "ergot";
  if (l.includes("scab")) return "ergot";
  return null;
}

// ── HuggingFace plant-disease (fallback) ──────────────────────────────────────
async function fetchPlantDiseaseModel(
  imageBuffer: Buffer,
  mimeType: string
): Promise<PredictionResult> {
  const res = await fetch(`${HF_PLANT_URL}?top_k=38`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.HUGGINGFACE_API_TOKEN}`,
      "Content-Type": mimeType,
    },
    body: new Uint8Array(imageBuffer),
    signal: AbortSignal.timeout(30000),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    if (res.status === 503) {
      let eta = 20;
      try { eta = Math.min(Math.ceil(JSON.parse(body).estimated_time ?? 20), 30); } catch {}
      await new Promise((r) => setTimeout(r, eta * 1000));
      return fetchPlantDiseaseModel(imageBuffer, mimeType);
    }
    throw new Error(`HuggingFace plant-disease ${res.status}: ${body.slice(0, 200)}`);
  }

  const data = (await res.json()) as Array<{ label: string; score: number }>;

  const scoreMap = new Map<string, number>([
    ["crown_rust", 0.001], ["stem_rust", 0.001], ["powdery_mildew", 0.001],
    ["fusarium", 0.001], ["septoria", 0.001], ["ergot", 0.001], ["healthy", 0.001],
  ]);

  for (const { label, score } of data) {
    const oatClass = mapLabelToOatClass(label);
    if (oatClass) {
      scoreMap.set(oatClass, (scoreMap.get(oatClass) ?? 0) + score);
    }
  }

  const total = Array.from(scoreMap.values()).reduce((s, v) => s + v, 0);
  const results = Array.from(scoreMap.entries())
    .map(([id, score]) => buildOatResult(id, total > 0 ? score / total : score))
    .filter(Boolean)
    .sort((a, b) => b!.score - a!.score) as OatResult[];

  return { top: results[0], results, source: "huggingface-plantdisease" };
}

// ── Appel Python EfficientNet-B3 ──────────────────────────────────────────────
async function fetchLocalModel(
  imageBuffer: Buffer,
  file: File
): Promise<PredictionResult | null> {
  try {
    const blob = new Blob([new Uint8Array(imageBuffer)], { type: file.type || "image/jpeg" });
    const fd = new FormData();
    fd.append("image", blob, file.name || "image.jpg");

    const res = await fetch(`${PYTHON_SERVER_URL}/predict`, {
      method: "POST",
      body: fd,
      signal: AbortSignal.timeout(30000),
    });

    if (!res.ok) return null;

    const data = await res.json();
    const results: OatResult[] = (data.results as Array<{ id: string; score: number }>)
      .map((r) => buildOatResult(r.id, r.score))
      .filter(Boolean) as OatResult[];

    results.sort((a, b) => b.score - a.score);
    return { top: results[0], results, source: "local-efficientnet" };
  } catch {
    return null;
  }
}

// ── Ensemble : moyenne pondérée des scores ────────────────────────────────────
function ensembleResults(
  r1: PredictionResult,
  r2: PredictionResult,
  w1: number,
  w2: number
): PredictionResult {
  const scoreMap = new Map<string, number>();
  for (const r of r1.results) scoreMap.set(r.id, (scoreMap.get(r.id) ?? 0) + r.score * w1);
  for (const r of r2.results) scoreMap.set(r.id, (scoreMap.get(r.id) ?? 0) + r.score * w2);

  const total = Array.from(scoreMap.values()).reduce((s, v) => s + v, 0);
  const results = Array.from(scoreMap.entries())
    .map(([id, score]) => buildOatResult(id, total > 0 ? score / total : score))
    .filter(Boolean)
    .sort((a, b) => b!.score - a!.score) as OatResult[];

  return { top: results[0], results, source: "ensemble" };
}

// ── Route handler ─────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("image") as File | null;
    if (!file)
      return NextResponse.json({ error: "Aucune image fournie." }, { status: 400 });

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    if (buffer.length < 100) {
      return NextResponse.json({ error: "Image trop petite ou corrompue." }, { status: 400 });
    }

    const mimeType = file.type || "image/jpeg";
    const hasAnthropicKey = !!process.env.ANTHROPIC_API_KEY;
    const hfAvailable = !!process.env.HUGGINGFACE_API_TOKEN;

    let prediction: PredictionResult;

    if (hasAnthropicKey) {
      // Claude Vision en parallèle avec EfficientNet local
      const [claudeResult, localResult] = await Promise.all([
        fetchClaudeVision(buffer, mimeType),
        fetchLocalModel(buffer, file),
      ]);

      if (claudeResult && localResult) {
        // Ensemble : Claude 75% + EfficientNet 25%
        prediction = ensembleResults(claudeResult, localResult, 0.75, 0.25);
      } else if (claudeResult) {
        prediction = { ...claudeResult, source: "claude-vision" };
      } else if (localResult) {
        prediction = localResult;
      } else if (hfAvailable) {
        prediction = await fetchPlantDiseaseModel(buffer, mimeType);
      } else {
        return NextResponse.json(
          { error: "Modèles IA temporairement indisponibles. Réessayez dans quelques secondes." },
          { status: 503 }
        );
      }
    } else if (hfAvailable) {
      const [hfResult, localResult] = await Promise.all([
        fetchPlantDiseaseModel(buffer, mimeType).catch(() => null),
        fetchLocalModel(buffer, file),
      ]);

      if (hfResult && localResult) {
        prediction = ensembleResults(hfResult, localResult, 0.65, 0.35);
      } else if (hfResult) {
        prediction = hfResult;
      } else if (localResult) {
        prediction = localResult;
      } else {
        return NextResponse.json(
          { error: "Modèles IA temporairement indisponibles. Réessayez dans quelques secondes." },
          { status: 503 }
        );
      }
    } else {
      const localResult = await fetchLocalModel(buffer, file);
      if (localResult) {
        prediction = localResult;
      } else {
        return NextResponse.json(
          { error: "Aucun modèle IA disponible. Configurez ANTHROPIC_API_KEY dans .env.local." },
          { status: 503 }
        );
      }
    }

    const { top, results } = prediction;

    // Sauvegarder dans Supabase (non-bloquant)
    void Promise.resolve(
      supabase.from("analyses").insert({
        disease_id: top.id,
        disease_label: top.label,
        probability: top.score,
        is_healthy: top.isHealthy,
        raw_results: results.map(({ id, label, score }) => ({ label: id, labelFr: label, score })),
        image_name: file.name || null,
      })
    ).catch(() => {});

    return NextResponse.json(prediction);
  } catch (err) {
    console.error("Predict error:", err);
    return NextResponse.json({ error: "Erreur interne du serveur." }, { status: 500 });
  }
}
