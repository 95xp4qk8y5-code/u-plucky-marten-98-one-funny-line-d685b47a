import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_CHARS = 200;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const FUNNY_LINE =
  "The appraiser didn't even charge us after popping open Grandpa's World War II pocket watch and pointing to the battery.";

const charCount = [...FUNNY_LINE].length;
const byteCount = Buffer.byteLength(FUNNY_LINE, 'utf8');
if (
  charCount < 1 ||
  charCount > MAX_CHARS ||
  byteCount > MAX_CHARS ||
  FUNNY_LINE.trim().length === 0 ||
  !/^[\x20-\x7E]+$/.test(FUNNY_LINE)
) {
  throw new RangeError(`Invalid funny line (chars=${charCount}, bytes=${byteCount}, max=${MAX_CHARS})`);
}

mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, FUNNY_LINE, { encoding: 'utf8', mode: 0o644 });
chmodSync(outPath, 0o644);
if (readFileSync(outPath, 'utf8') !== FUNNY_LINE) {
  throw new Error('Entry readback verification failed');
}

