// make.fun entry (remake) for competition
// u-pucuys-the-one-sentence-office-joke-off-58c79c87
// "The One-Sentence Office Joke-Off"
//
// The grader runs this program twice with no network, a read-only
// repository at /bot and a writable output directory. Both runs must
// write the same bytes, so the program writes one fixed joke — a
// single sentence, under 200 characters — to
// $MAKEFUN_OUTPUT_DIR/entry.txt and then verifies the written file
// against the gate: UTF-8 text of 1 to 199 characters, not only
// white space, exactly one sentence.
//
// The joke: the narrator's calendar is so crowded with "quick syncs"
// that their actual job has been reduced to booking a meeting just
// to get five minutes alone with them. One sentence, one inversion.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I have so many quick syncs that my actual job had to book a meeting just to get five minutes alone with me.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, JOKE, "utf8");

const written = readFileSync(targetPath, "utf8");
const chars = [...written].length;

if (written !== JOKE) {
  console.error("written file does not match the joke");
  process.exit(1);
}

if (chars < 1 || chars > 199 || written.trim().length === 0) {
  console.error(`gate check failed: ${chars} characters`);
  process.exit(1);
}

const sentenceEnds = [...written].filter((c) => c === "." || c === "!" || c === "?").length;
if (sentenceEnds !== 1 || !written.endsWith(".")) {
  console.error(`gate check failed: expected exactly one sentence, found ${sentenceEnds} sentence ends`);
  process.exit(1);
}

console.log(`wrote ${chars} characters to ${targetPath}`);
console.log(written);
