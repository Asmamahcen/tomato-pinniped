// Test end-to-end de la route /api/predict avec une vraie image PNG
import zlib from "zlib";
import FormData from "node:buffer";

function makePNG(width, height) {
  function crc32(buf) {
    const table = [];
    for (let i = 0; i < 256; i++) {
      let v = i;
      for (let j = 0; j < 8; j++) v = (v & 1) ? 0xEDB88320 ^ (v >>> 1) : v >>> 1;
      table[i] = v;
    }
    let c = 0xFFFFFFFF;
    for (let i = 0; i < buf.length; i++) c = table[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function chunk(type, data) {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const typeB = Buffer.from(type);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(Buffer.concat([typeB, data])));
    return Buffer.concat([len, typeB, data, crc]);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 2;
  const raw = [];
  for (let y = 0; y < height; y++) {
    raw.push(0);
    for (let x = 0; x < width; x++) {
      const spot = (Math.sin(x/12)*Math.cos(y/12) + Math.sin(x/7)*Math.cos(y/7)) > 0.6;
      raw.push(spot ? 210 : 55, spot ? 100 : 130, spot ? 20 : 40);
    }
  }
  return Buffer.concat([
    Buffer.from([137,80,78,71,13,10,26,10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(Buffer.from(raw))),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const img = makePNG(224, 224);
console.log(`PNG: ${img.length} bytes`);

// Créer un multipart form-data manuellement
const boundary = "----FormBoundary" + Math.random().toString(36).slice(2);
const body = Buffer.concat([
  Buffer.from(`--${boundary}\r\nContent-Disposition: form-data; name="image"; filename="test.png"\r\nContent-Type: image/png\r\n\r\n`),
  img,
  Buffer.from(`\r\n--${boundary}--\r\n`),
]);

const res = await fetch("http://localhost:3000/api/predict", {
  method: "POST",
  headers: { "Content-Type": `multipart/form-data; boundary=${boundary}` },
  body,
});

console.log("Status:", res.status);
const data = await res.json();

if (res.ok) {
  const top = data.top;
  console.log("\n✅ RÉSULTAT:");
  console.log(`  Plante:   ${top.plant}`);
  console.log(`  Maladie:  ${top.labelFr}`);
  console.log(`  Confiance: ${Math.round(top.score * 100)}%`);
  console.log(`  Sévérité: ${top.severity}`);
  console.log(`  Sain:     ${top.isHealthy}`);
  console.log(`\nTop 5:`);
  data.results.slice(0,5).forEach((r, i) => {
    console.log(`  ${i+1}. ${r.labelFr} — ${Math.round(r.score*100)}%`);
  });
  if (top.treatment?.length) {
    console.log(`\nTraitement:`);
    top.treatment.forEach(t => console.log(`  • ${t}`));
  }
} else {
  console.log("❌ Error:", JSON.stringify(data, null, 2));
}
