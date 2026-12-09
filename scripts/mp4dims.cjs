const fs = require('fs');

function readBoxes(buf, start, end, depth, results) {
  let offset = start;
  while (offset + 8 <= end) {
    const size = buf.readUInt32BE(offset);
    const type = buf.toString('ascii', offset + 4, offset + 8);
    const boxSize = size === 0 ? end - offset : size;
    if (boxSize < 8) break;

    if (type === 'tkhd') {
      const version = buf.readUInt8(offset + 8);
      const wOffset = version === 1 ? offset + 96 : offset + 84;
      const width = buf.readUInt32BE(wOffset) / 65536;
      const height = buf.readUInt32BE(wOffset + 4) / 65536;
      results.push({ width, height });
    }

    if (type === 'moov' || type === 'trak' || type === 'mdia') {
      readBoxes(buf, offset + 8, offset + boxSize, depth + 1, results);
    }

    offset += boxSize;
  }
}

const file = process.argv[2];
const buf = fs.readFileSync(file);
const results = [];
readBoxes(buf, 0, buf.length, 0, results);
console.log(file, JSON.stringify(results));
