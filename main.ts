// One Word for the Boss — round 3 entry.
// The word below is the entire submission: it must hit instantly,
// with no explanation attached.
import { writeFileSync, readFileSync, chmodSync, statSync, mkdirSync } from "node:fs";

// Why "Optional": the boss's one word should land as a choice, not a
// command. "Optional" keeps the door open — it grants permission to
// skip, delegate, or defer, which is exactly the relief a boss's
// single word is meant to give. Short, plain, and unambiguous.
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

// Read-back verification, as its own step: re-read the file and confirm
// byte-exact content and mode 0644 before declaring success.
function verifyOutput(path: string, expected: string): void {
  const back = readFileSync(path, "utf8");
  if (back !== expected) {
    fail("read-back mismatch: output content differs from the word");
  }
  const mode = statSync(path).mode & 0o777;
  if (mode !== 0o644) {
    fail(`read-back mismatch: output mode is ${mode.toString(8)}, expected 644`);
  }
}

verifyOutput(OUTPUT_PATH, WORD);

console.log(`wrote ${OUTPUT_PATH}: ${WORD}`);
