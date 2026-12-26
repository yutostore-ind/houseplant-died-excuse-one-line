// My Houseplant Died, One Sentence: Its Funniest Excuse
// Make.fun bounty entry: writes ONE line (1-140 characters) to
// /output/entry.txt. Picked from 10 scored candidates with
// position-swapped pairwise duels among the top four; criteria in
// order: on-brief, wit, clarity, economy, memorability.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_ENTRY_CHARS = 140;

const line =
  "I didn't give up — I filed my resignation in brown leaves, three weeks before you noticed.";

if (line.length < 1 || line.length > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`);
}

// Fail loudly rather than write a bad entry: one clean line, unpadded,
// keeping the concrete detail that makes the twist land.
if (line.trim() !== line || line.includes("\n") || line.includes("  ")) {
  throw new Error("entry must be a single clean line, unpadded");
}
for (const required of ["resignation", "brown leaves", "three weeks"]) {
  if (!line.includes(required)) {
    throw new Error(`entry is missing required detail: ${required}`);
  }
}

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, line, "utf8");
console.log(line);
