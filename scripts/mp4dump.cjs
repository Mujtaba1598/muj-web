const fs = require('fs');

function readBoxes(buf, start, end, depth) {
  let offset = start;
  while (offset + 8 <= end) {
    const size = buf.readUInt32BE(offset);
    const type = buf.toString('ascii', offset + 4, offset + 8);
    const boxSize = size === 0 ? end - offset : size;
    if (boxSize < 8) break;
    console.log(' '.repeat(depth * 2), type, boxSize, 'at', offset);

    if (['moov', 'trak', 'mdia', 'minf', 'stbl'].includes(type)) {
      readBoxes(buf, offset + 8, offset + boxSize, depth + 1);
    }

    offset += boxSize;
  }
}

const file = process.argv[2];
const buf = fs.readFileSync(file);
readBoxes(buf, 0, buf.length, 0);
