// Write the Letter a Friend Needs After Their First Crypto Mistake.
//
// A tiny program that hands in one short, warm letter to a friend
// who has just made their first crypto mistake. The letter names how
// the mistake feels, passes on one honest lesson worth keeping —
// never put in money you need back this month, and never chase a
// loss with a bigger bet the same night — and leaves the friend
// steadier and more willing to keep going. Warmth beats cleverness:
// it sounds like it came from someone who has been there, not from
// a market explainer. The letter is addressed to no one in
// particular, so it reads as a letter to any friend.

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LETTER =
  'Hey — I heard about the trade, and first: breathe. Everyone who stays in crypto has a ' +
  'story like this; mine cost me more than I like to admit. The lesson I kept is simple: ' +
  'never put in money you need back this month, and never chase a loss with a bigger bet the ' +
  'same night. You didn\u2019t fail; you paid tuition, and the sting means you\u2019ll remember it. ' +
  'Write down what happened, what you\u2019d do differently, and the one rule you\u2019ll keep next ' +
  'time — then close the charts for a few days. The market will still be there. You are ' +
  'smarter than one bad trade, and I\u2019m proud you told me. Call me when you\u2019re ready to talk ' +
  'it through. — Your friend';

// The sealed gate takes UTF-8 text of 1 to 700 characters, not only
// white space. Refuse to hand in a letter that cannot pass it.
function assertGateOk(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 700) {
    throw new Error(`letter is ${length} characters; the gate needs 1-700`);
  }
  if (text.trim().length === 0) {
    throw new Error('letter is blank-only; the gate rejects it');
  }
}

function handIn(outDir: string): void {
  assertGateOk(LETTER);
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true });
  }
  writeFileSync(join(outDir, 'entry.txt'), LETTER, 'utf8');
}

// The grader mounts its output directory; fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
handIn(outDir);

// Keep a local copy beside the program too, in case grading reads
// the repo's own output folder instead of the mounted one.
if (outDir !== 'output') {
  handIn('output');
}
