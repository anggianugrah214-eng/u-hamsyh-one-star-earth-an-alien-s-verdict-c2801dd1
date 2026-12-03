// One-Star Earth: An Alien's Verdict — a disappointed alien tourist's review.
// Written fresh in this session for make.fun's bounty of the same name.
// The voice: a weary travel critic, deadpan throughout. Sentence one sets
// the brochure promise against the one specific grievance — the locals
// spending the week staring at glowing rectangles and calling it work —
// human life read as a strange hotel amenity by fresh alien eyes. Sentence
// two is the review-site verdict itself: one star, would not return. No
// shouting, no stacked insults, no second grievance: understatement does
// the work, and the entry stays inside two sentences.
//
// Revision: added the gate guard below, so a future edit to the text can
// never silently break the competition's 1–250 character rule — the program
// fails loudly instead of writing an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "The brochure promised breathable air and friendly locals; the locals spent the whole trip staring at glowing rectangles and calling it work. One star, would not return.";

// The sealed gate accepts UTF-8 text of 1 to 250 characters, not only
// whitespace. Fail loudly here rather than write an entry that cannot win.
if (line.length < 1 || line.length > 250 || line.trim().length === 0) {
  throw new Error(`entry must be 1-250 characters, got ${line.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, line);
