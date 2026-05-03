import { NextResponse } from "next/server";

const PYTHON_SERVER_URL = process.env.PYTHON_MODEL_URL || "http://localhost:8000";
const HF_PLANT_URL =
  "https://router.huggingface.co/hf-inference/models/linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification";

// Ping plant-disease model pour le garder chaud (fire-and-forget)
function warmupHF(token: string) {
  fetch(HF_PLANT_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "image/jpeg" },
    body: new Uint8Array(1),
    signal: AbortSignal.timeout(8000),
  }).catch(() => {});
}

export async function GET() {
  const hfToken = process.env.HUGGINGFACE_API_TOKEN;
  const hfAvailable = !!hfToken;
  const claudeAvailable = !!process.env.ANTHROPIC_API_KEY;

  // Warm up plant-disease model en arrière-plan si token disponible
  if (hfToken) warmupHF(hfToken);

  try {
    const res = await fetch(`${PYTHON_SERVER_URL}/health`, {
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok)
      return NextResponse.json({ model_loaded: false, server_up: false, hf_available: hfAvailable, claude_available: claudeAvailable });
    const data = await res.json();
    return NextResponse.json({ model_loaded: data.model_loaded, server_up: true, hf_available: hfAvailable, claude_available: claudeAvailable });
  } catch {
    return NextResponse.json({ model_loaded: false, server_up: false, hf_available: hfAvailable, claude_available: claudeAvailable });
  }
}
