const fs = require('fs');
const path = require('path');
const convert = require('heic-convert');

const src = process.argv[2];
const dest = process.argv[3];

async function main() {
  const inputBuffer = fs.readFileSync(src);
  const outputBuffer = await convert({
    buffer: inputBuffer,
    format: 'JPEG',
    quality: 0.85,
  });
  fs.writeFileSync(dest, outputBuffer);
  console.log('Converted', src, '->', dest, outputBuffer.length, 'bytes');
}

main().catch((e) => {
  console.error('FAILED', e.message);
  process.exit(1);
});
