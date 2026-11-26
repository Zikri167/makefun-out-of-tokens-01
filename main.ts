// Out of Tokens, Mid-Sentence — entry program.
//
// Writes exactly one line to /output/entry.txt: the error message an AI
// agent shows when it runs out of tokens mid-sentence. Stdlib only,
// deterministic, no network. The line is written with no trailing newline
// so the file is exactly the entry text (103 characters, within the 1–140
// gate).
//
// Why this line: it opens in the flat voice of a real error message
// ("Error: out of tokens."), then turns — the sentence's brilliant ending
// was eaten and replaced by the very error message the reader is holding. The
// joke lives inside the line itself, needs no prior conversation, and every
// word earns its place.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Error: out of tokens. This sentence had a brilliant ending. It has been replaced by this error message.";

// Fail loudly instead of submitting an invalid entry if the line ever
// drifts outside the gate (1–140 characters, not only whitespace).
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate: ${LINE.length} characters`);
}

const out = process.argv[2] ?? "/output/entry.txt";

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
