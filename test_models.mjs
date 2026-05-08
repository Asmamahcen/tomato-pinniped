// Génère un PNG RGB valide 224x224 sans dépendances externes
import { createWriteStream } from "fs";
import zlib from "zlib";

const TOKEN = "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";

function makePNG(width, height) {
  function crc32(buf) {
    let c = 0xFFFFFFFF;
    const table = [];
    for (let i = 0; i < 256; i++) {
      let v = i;
      for (let j = 0; j < 8; j++) v = (v & 1) ? 0xEDB88320 ^ (v >>> 1) : v >>> 1;
      table[i] = v;
    }
    for (let i = 0; i < buf.length; i++) c = table[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function chunk(type, data) {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const typeB = Buffer.from(type);
    const combined = Buffer.concat([typeB, data]);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(combined));
    return Buffer.concat([len, typeB, data, crc]);
  }

  // IHDR
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 2; // 8-bit RGB
  ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

  // Image data: green background with orange spots (simulates rust disease)
  const raw = [];
  for (let y = 0; y < height; y++) {
    raw.push(0); // filter type none
    for (let x = 0; x < width; x++) {
      const dx = x - width/2, dy = y - height/2;
      // Orange spots pattern (simulates crown rust pustules)
      const spot = (Math.sin(x/15)*Math.cos(y/15) + Math.sin(x/8)*Math.cos(y/8)) > 0.5;
      if (spot) {
        raw.push(210, 110, 20); // orange-brown rust color
      } else {
        raw.push(60 + (y % 20), 120 + (x % 15), 40); // green leaf
      }
    }
  }
  const compressed = zlib.deflateSync(Buffer.from(raw));

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), // PNG signature
    chunk("IHDR", ihdr),
    chunk("IDAT", compressed),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const imageBuffer = makePNG(224, 224);
console.log(`PNG generated: ${imageBuffer.length} bytes`);

const MODELS = [
  "ozair/ViT-base-patch16-224-plant-disease",
  "dima806/plant_leaf_disease_image_detection",
  "linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification",
  "nickmuchi/wheat-disease-detection-vit",
  "JaykumarPatel/plant-disease-detection",
  "Diginsa/plant-disease-detection",
  "Falconsai/plant_disease_classification",
  "rashidissam/plant_leaf_disease",
  "Sulv/plant-disease-classification",
  "AhmedSSoliman/ViT-plant-disease-detection",
  "mani/plant-disease-detection",
  "tanmaythakral/plant-disease-detection",
  "google/vit-base-patch16-224",
];

async function testModel(model, imageBuffer) {
  const url = `https://router.huggingface.co/hf-inference/models/${model}`;
  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/octet-stream" },
      body: imageBuffer,
      signal: AbortSignal.timeout(20000),
    });
    const text = await r.text();
    if (r.ok) {
      const data = JSON.parse(text);
      const top3 = data.slice(0,3).map(d => `"${d.label}" ${(d.score*100).toFixed(1)}%`).join(", ");
      console.log(`✅ ${model}\n   ${top3}`);
      return { model, ok: true, data };
    } else {
      console.log(`❌ ${model} — HTTP ${r.status}: ${text.slice(0,100)}`);
      return { model, ok: false, status: r.status };
    }
  } catch (e) {
    console.log(`⏱ ${model} — ${e.message?.slice(0,60)}`);
    return { model, ok: false };
  }
}

const results = [];
for (const m of MODELS) {
  results.push(await testModel(m, imageBuffer));
  await new Promise(r => setTimeout(r, 600));
}

console.log("\n=== WORKING MODELS ===");
results.filter(r => r.ok).forEach(r => {
  const top = r.data?.[0];
  console.log(`  ✅ ${r.model} → "${top?.label}"`);
});
