import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_CHARS = 200;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const FUNNY_LINE =
  'An old coworker listed me as a reference without asking, so I told the recruiter he never missed a day before the audit.';

const charCount = [...FUNNY_LINE].length;
if (charCount < 1 || charCount > MAX_CHARS || FUNNY_LINE.trim().length === 0) {
  throw new RangeError(`Invalid one-liner length: ${charCount}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), FUNNY_LINE, 'utf8');
