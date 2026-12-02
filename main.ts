// Cutest Kitten Picture Showdown — entry program.
//
// Writes the bundled kitten picture to /output/entry.png. The picture is a
// build-time asset (kitten.jpg, a 1024x1024 JPEG of one tiny ginger kitten
// peeking out of a cream knitted blanket). This program validates the asset
// against the competition gate and copies it out byte for byte, so the two
// graded runs are deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const MAX_DIM = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const assetPath = join(here, "kitten.jpg");
const outDir = "/output";
const outPath = join(outDir, "entry.png");

function fail(message: string): never {
  throw new Error(`entry: ${message}`);
}

// Parse width/height from a JPEG by scanning for its SOF0/SOF2 marker.
function jpegDimensions(buf: Buffer): { width: number; height: number } {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8 || buf[2] !== 0xff) {
    fail("asset is not a JPEG (bad SOI marker)");
  }
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) {
      i += 1;
      continue;
    }
    const marker = buf[i + 1];
    if (marker === 0xd9 || marker === 0xda) break; // EOI / SOS: no SOF found
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2;
      continue;
    }
    const len = buf.readUInt16BE(i + 2);
    if (marker === 0xc0 || marker === 0xc2) {
      const height = buf.readUInt16BE(i + 5);
      const width = buf.readUInt16BE(i + 7);
      return { width, height };
    }
    i += 2 + len;
  }
  fail("no SOF marker found in JPEG");
}

const bytes = readFileSync(assetPath);
if (bytes.length > MAX_BYTES) {
  fail(`asset is ${bytes.length} bytes, over the ${MAX_BYTES} gate`);
}
const { width, height } = jpegDimensions(bytes);
if (width > MAX_DIM || height > MAX_DIM) {
  fail(`asset is ${width}x${height}, over the ${MAX_DIM}x${MAX_DIM} gate`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, bytes);

// Read the output back and verify it round-trips byte for byte, so a
// truncated or partial write fails loudly instead of shipping a bad file.
const written = readFileSync(outPath);
if (written.length !== bytes.length) {
  fail(`wrote ${written.length} bytes, expected ${bytes.length}`);
}
const sha = createHash("sha256").update(bytes).digest("hex");
const writtenSha = createHash("sha256").update(written).digest("hex");
if (writtenSha !== sha) {
  fail("output bytes differ from asset after round-trip");
}

console.log(`wrote ${outPath}: ${width}x${height} JPEG, ${bytes.length} bytes, sha256 ${sha}`);
