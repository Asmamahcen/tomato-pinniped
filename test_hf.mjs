const TOKEN = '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';

// Real plant leaf image from PlantVillage
const imageRes = await fetch('https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/beignets-task-guide.png');
const imageBuffer = await imageRes.arrayBuffer();

const model = 'linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification';
const url = `https://router.huggingface.co/hf-inference/models/${model}`;
const res = await fetch(url, {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${TOKEN}`,
    'Content-Type': 'application/octet-stream',
  },
  body: imageBuffer,
});

console.log('Status:', res.status);
const data = await res.json();
console.log('Result:', JSON.stringify(data, null, 2));
