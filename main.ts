// Tiny Coworkers — one excuse line for the make.fun bounty
// "The Funniest Excuse for Missing a Meeting".
//
// The joke is built from three beats so the wording stays deliberate:
//   1. the setup   — the employee really did set reminders;
//   2. the betrayal — every reminder stayed silent while it happened;
//   3. the twist   — they behaved like tiny coworkers covering for him.
// Assembled, that is a single English sentence of 19 words, inside the
// bounty's 20-word limit and the 1-150 character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const beats = {
  setup: "I set three reminders",
  betrayal: "and they all watched me miss it in silence",
  twist: "like tiny coworkers covering for me",
} as const;

function assembleExcuse(): string {
  const sentence = `${beats.setup} ${beats.betrayal}, ${beats.twist}.`;
  const wordCount = sentence.split(/\s+/).filter(Boolean).length;
  if (wordCount > 20) {
    throw new Error(`excuse is ${wordCount} words, over the 20-word limit`);
  }
  if (sentence.length < 1 || sentence.length > 150) {
    throw new Error(`excuse is ${sentence.length} characters, outside 1-150`);
  }
  // The bounty wants exactly one sentence: a single closing period and
  // no sentence break hiding inside the line.
  const periods = sentence.match(/\./g)?.length ?? 0;
  if (periods !== 1 || !sentence.endsWith(".")) {
    throw new Error(`excuse must be one sentence, found ${periods} periods`);
  }
  return sentence;
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, assembleExcuse() + "\n", "utf8");
