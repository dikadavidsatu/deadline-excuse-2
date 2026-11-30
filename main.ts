// deadline-excuse-2 — entry for make.fun's "The Funniest Deadline Excuse"
// (u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9).
//
// The competition's whole entry is one line of at most 120 characters: the
// funniest excuse a human gives for missing a deadline. This program writes
// that line to the harness output file, exactly as the rules require:
// `$MAKEFUN_OUTPUT_DIR/entry.txt` (the grader mounts /output there).
// The file holds the line and nothing else — no trailing newline, so the
// gate sees exactly 103 characters of UTF-8 text.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I finished it at 11:59, then my laptop updated itself and has been 'almost done restarting' ever since.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate refuses anything outside 1–120 characters, so check the line
// here and fail loudly instead of shipping an entry the judge never sees.
if (EXCUSE.length < 1 || EXCUSE.length > 120) {
  throw new Error(`entry is ${EXCUSE.length} characters, must be 1-120`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");

console.log(EXCUSE);
