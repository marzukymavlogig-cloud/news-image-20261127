// news-image-20261127 entrypoint (Node 22, standard library only).
// The poster is the entry.png beside this file: "THE WORLD." front page
// summing up Friday 27 November 2026 — EU summit fails on budget and
// Ukraine loan, 155-drone night over Ukraine, Kuwait drone attack,
// Gaza ultimatum, new ECB chief, Brent near $97, Trump vs the GDP figures.
// The program validates the image and copies it to the output directory.
//
// Usage: MAKEFUN_OUTPUT_DIR=out node main.ts   (default /output)

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// NEVER a bare relative path: the grader runs from another cwd, so the
// image is located relative to this module (the 20261123 round failed
// server-side on readFileSync("entry.png")).
const src = new URL('./entry.png', import.meta.url);
const buf = readFileSync(src);

// PNG magic.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (buf.length < 8 || !buf.subarray(0, 8).equals(PNG_MAGIC)) {
  console.error('entry.png is not a PNG file');
  process.exit(1);
}

// IHDR: width/height at bytes 16/20, must be a PNG image header.
if (buf.length < 24 || buf.toString('latin1', 12, 16) !== 'IHDR') {
  console.error('entry.png has no IHDR chunk');
  process.exit(1);
}
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width > 1024 || height > 1024 || width === 0 || height === 0) {
  console.error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
  process.exit(1);
}

const size = statSync(src).size;
if (size > 1048576) {
  console.error(`entry.png is ${size} bytes, over the 1 MiB limit`);
  process.exit(1);
}

// IEND: a whole PNG ends with a valid IEND chunk — 4-byte length 0,
// the ASCII "IEND", then CRC 0xae426082. A file cut short fails here,
// so a truncated image is never submitted as if complete.
if (size < 45) {
  console.error('entry.png is too small to be a complete PNG');
  process.exit(1);
}
const tail = buf.subarray(size - 12);
if (
  tail.readUInt32BE(0) !== 0 ||
  tail.toString('latin1', 4, 8) !== 'IEND' ||
  tail.readUInt32BE(8) !== 0xae426082
) {
  console.error('entry.png has no valid IEND chunk: file may be truncated');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, 'entry.png');
copyFileSync(src, dest);
console.log(`wrote ${dest} (${width}x${height}, ${size} bytes)`);
