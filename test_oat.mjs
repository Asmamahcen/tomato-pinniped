import { deflateSync } from "zlib";

function crcB(buf) {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) { let c = i; for (let j = 0; j < 8; j++) c = (c & 1) ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; table[i] = c; }
  let crc = 0xFFFFFFFF;
  for (const b of buf) crc = table[(crc ^ b) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function mkChunk(type, data) {
  const tb = Buffer.from(type, "ascii");
  const lb = Buffer.alloc(4); lb.writeUInt32BE(data.length);
  const cb = Buffer.alloc(4); cb.writeUInt32BE(crcB(Buffer.concat([tb, data])));
  return Buffer.concat([lb, tb, data, cb]);
}

function makePNG(r, g, b, w = 50, h = 50) {
  const scanline = Buffer.alloc(1 + w * 3);
  scanline[0] = 0;
  for (let x = 0; x < w; x++) { scanline[1 + x*3] = r; scanline[2 + x*3] = g; scanline[3 + x*3] = b; }
  const raw = Buffer.concat(Array(h).fill(scanline));
  const compressed = deflateSync(raw);
  const sig = Buffer.from([137,80,78,71,13,10,26,10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([sig, mkChunk("IHDR", ihdr), mkChunk("IDAT", compressed), mkChunk("IEND", Buffer.alloc(0))]);
}

async function testAPI(name, r, g, b) {
  const png = makePNG(r, g, b);
  const boundary = "----FormBoundary" + Math.random().toString(36).slice(2);
  const body = Buffer.concat([
    Buffer.from(`--${boundary}\r\nContent-Disposition: form-data; name="image"; filename="test.png"\r\nContent-Type: image/png\r\n\r\n`),
    png,
    Buffer.from(`\r\n--${boundary}--\r\n`),
  ]);
  const res = await fetch("http://localhost:3000/api/predict", {
    method: "POST",
    headers: { "Content-Type": `multipart/form-data; boundary=${boundary}` },
    body,
  });
  const data = await res.json();
  console.log(`\n${name} (RGB ${r},${g},${b})`);
  if (data.top) {
    data.results.slice(0, 4).forEach(({ label, score, icon }, i) => {
      console.log(`  ${i === 0 ? "▶" : " "} ${icon} ${label}: ${Math.round(score * 100)}%`);
    });
  } else {
    console.log("  Erreur:", data.error);
  }
}

await testAPI("Orange-brun  → attend: Rouille Couronnée", 200, 100, 20);
await testAPI("Vert vif     → attend: Avoine Saine",      50,  180, 40);
await testAPI("Blanc-gris   → attend: Oïdium",            220, 220, 215);
await testAPI("Rouge foncé  → attend: Rouille des Tiges", 160, 30,  20);
await testAPI("Noir-violet  → attend: Ergot",             40,  10,  60);
await testAPI("Jaune-vert   → attend: Septoriose",        160, 180, 30);
