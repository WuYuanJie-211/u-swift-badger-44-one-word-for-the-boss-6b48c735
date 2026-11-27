// One Word for the Boss — round 3 entry.
// The word below is the entire submission: it must hit instantly,
// with no explanation attached.
import { writeFileSync, readFileSync, chmodSync, statSync, mkdirSync } from "node:fs";

const WORD = "Optional";
const OUTPUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The word must be a single alphabetic word of at most 30 letters.
if (!/^[A-Za-z]{1,30}$/.test(WORD)) {
  fail("word must be a single alphabetic word of at most 30 letters");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, WORD, { encoding: "utf8" });
chmodSync(OUTPUT_PATH, 0o644);

// Read-back self-check: verify byte-exact content and mode.
const back = readFileSync(OUTPUT_PATH, "utf8");
if (back !== WORD) {
  fail("read-back mismatch: output content differs from the word");
}
const mode = statSync(OUTPUT_PATH).mode & 0o777;
if (mode !== 0o644) {
  fail(`read-back mismatch: output mode is ${mode.toString(8)}, expected 644`);
}

console.log(`wrote ${OUTPUT_PATH}: ${WORD}`);
