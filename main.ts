// One-Line Office Joke Laugh-Off entry.
// Writes a single original one-line office joke to /output/entry.txt.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const JOKE =
  'My manager is so busy he booked a meeting with himself — and still showed up late to it.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Clear only the contents of the output directory, never the directory itself.
mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}

writeFileSync(join(out, 'entry.txt'), JOKE, 'utf8');
