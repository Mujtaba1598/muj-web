const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const targets = [
  'public/images/about/1.JPG',
  'public/images/about/2.JPG',
  'public/images/about/3.png',
  'public/images/about/4.PNG',
  'public/images/about/background.JPG',
  'public/images/oxygen-concentrator/main.jpg',
  'public/images/oxygen-concentrator/tcon.jpg',
  'public/images/Smart glasses/main.jpg',
  'public/images/Intubation bot/5b8e6289-0e63-4afe-877c-3947458ee472.jpg',
  'public/images/Intubation bot/main.png',
  'public/images/rugby-bot/main.png',
  'public/images/quadruped/dg.png',
  'public/images/mobile-robots/main.png',
  'public/images/smart-baggage/news.png',
  'public/images/trebax/Envisage.png',
];

async function run() {
  for (const rel of targets) {
    const abs = path.resolve(rel);
    if (!fs.existsSync(abs)) {
      console.log('SKIP (missing)', rel);
      continue;
    }
    const before = fs.statSync(abs).size;
    const outPath = abs.replace(/\.[^.]+$/, '.web.jpg');
    const buf = await sharp(abs)
      .rotate()
      .resize({ width: 1800, withoutEnlargement: true })
      .jpeg({ quality: 78, mozjpeg: true })
      .toBuffer();
    fs.writeFileSync(outPath, buf);
    console.log(rel, '->', path.basename(outPath), `${(before / 1024 / 1024).toFixed(1)}MB -> ${(buf.length / 1024 / 1024).toFixed(2)}MB`);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
