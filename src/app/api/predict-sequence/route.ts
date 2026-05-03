/**
 * AvenAI — Route API Next.js pour la prédiction par séquence nucléotidique
 * Dataset source : T3 Oat (Triticeae Toolbox) — oat.triticeaetoolbox.org
 *
 * POST /api/predict-sequence
 *   Content-Type: multipart/form-data
 *   Champs :
 *     file     – fichier FASTA (optionnel)
 *     sequence – séquence texte brute (optionnel)
 */

import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

const FASTAPI_URL   = process.env.FASTAPI_URL    ?? "http://localhost:8000";
const MAX_FASTA_MB  = 5;

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") ?? "";

    if (!contentType.includes("multipart/form-data")) {
      return NextResponse.json({ error: "Content-Type multipart/form-data requis." }, { status: 400 });
    }

    const formData = await req.formData();
    const file     = formData.get("file")     as File   | null;
    const sequence = formData.get("sequence") as string | null;

    // ── Validation ──────────────────────────────────────────────────────────
    if (!file && (!sequence || sequence.trim().length < 20)) {
      return NextResponse.json(
        { error: "Fournissez un fichier FASTA ou une séquence d'au moins 20 bases." },
        { status: 400 }
      );
    }

    if (file && file.size > MAX_FASTA_MB * 1024 * 1024) {
      return NextResponse.json(
        { error: `Fichier trop grand (max ${MAX_FASTA_MB} Mo).` },
        { status: 400 }
      );
    }

    // ── Appel FastAPI /predict-sequence ─────────────────────────────────────
    const fd = new FormData();
    if (file) {
      fd.append("file", file, file.name);
    } else if (sequence) {
      fd.append("sequence", sequence.trim());
    }

    let result: Record<string, unknown>;
    try {
      const resp = await fetch(`${FASTAPI_URL}/predict-sequence`, {
        method: "POST",
        body:   fd,
        signal: AbortSignal.timeout(30_000),
      });

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({ detail: resp.statusText }));
        return NextResponse.json(
          { error: (err as { detail?: string }).detail ?? "Erreur serveur séquence." },
          { status: resp.status }
        );
      }

      result = await resp.json();
    } catch (fetchErr: unknown) {
      // FastAPI non disponible → mode démo (réponse neutre)
      console.warn("[predict-sequence] FastAPI indisponible — mode démo:", fetchErr);
      result = buildDemoResult(sequence ?? (file ? "FASTA_FILE" : ""));
    }

    // ── Sauvegarde Supabase (optionnel — erreur silencieuse) ─────────────────
    try {
      const top = result.top as {
        id: string; label: string; score: number; isHealthy: boolean;
      } | undefined;

      if (top && supabase) {
        await supabase.from("analyses").insert({
          disease_id:    top.id,
          disease_label: top.label,
          probability:   top.score,
          is_healthy:    top.isHealthy,
          image_name:    file?.name ?? "sequence_input",
          source:        "cnn1d-t3oat",
        });
      }
    } catch {
      // Sauvegarde non critique
    }

    return NextResponse.json(result);
  } catch (err) {
    console.error("[predict-sequence] Erreur:", err);
    return NextResponse.json({ error: "Erreur interne du serveur." }, { status: 500 });
  }
}

// ── Mode démo : résultat neutre quand FastAPI n'est pas disponible ─────────────
function buildDemoResult(input: string): Record<string, unknown> {
  const classes = [
    { id: "healthy",        label: "Avoine saine",       labelEn: "Healthy Oat",           color: "#16a34a", icon: "🌿", severity: "aucune",      isHealthy: true  },
    { id: "crown_rust",     label: "Rouille Couronnée",  labelEn: "Crown Rust",             color: "#d97706", icon: "🟠", severity: "très élevée", isHealthy: false },
    { id: "stem_rust",      label: "Rouille des Tiges",  labelEn: "Stem Rust",              color: "#dc2626", icon: "🔴", severity: "très élevée", isHealthy: false },
    { id: "powdery_mildew", label: "Oïdium",             labelEn: "Powdery Mildew",         color: "#9ca3af", icon: "⬜", severity: "modérée",     isHealthy: false },
    { id: "fusarium",       label: "Fusariose",          labelEn: "Fusarium Head Blight",   color: "#7c3aed", icon: "🟣", severity: "élevée",      isHealthy: false },
    { id: "septoria",       label: "Septoriose",         labelEn: "Septoria Leaf Blotch",   color: "#0891b2", icon: "🔵", severity: "modérée",     isHealthy: false },
    { id: "ergot",          label: "Ergot",              labelEn: "Ergot",                  color: "#1d4ed8", icon: "⚫", severity: "élevée",      isHealthy: false },
  ];

  // Scores aléatoires mais cohérents (somme = 1)
  const raw = classes.map(() => Math.random());
  const sum = raw.reduce((a, b) => a + b, 0);
  const results = classes.map((c, i) => ({ ...c, score: raw[i] / sum }));
  results.sort((a, b) => b.score - a.score);

  return {
    top:              results[0],
    results,
    source:           "cnn1d-t3oat-demo",
    seq_len:          input.replace(/[^ACGTacgt]/g, "").length || 0,
    num_sequences:    1,
    sequence_details: [],
    model_loaded:     false,
    dataset_ref:      "T3 Oat (Triticeae Toolbox) — oat.triticeaetoolbox.org",
    demo_mode:        true,
  };
}
