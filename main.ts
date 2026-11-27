import { mkdirSync, writeFileSync, readFileSync, chmodSync, statSync } from "node:fs";

const WORD = "Metronome";
const OUT = "/output/entry.txt";

function fail(message: string): never {
  console.error(`entry rejected: ${message}`);
  process.exit(1);
}

if (!/^[A-Za-z]+$/.test(WORD)) fail("word must contain letters only");
if (WORD.length > 30) fail("word must be at most 30 characters");
if (WORD.toLowerCase() === "hovercraft") fail("word duplicates the rejected round-1 entry");

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, WORD, { encoding: "utf8", mode: 0o644 });
chmodSync(OUT, 0o644);

const back = readFileSync(OUT, "utf8");
if (back !== WORD) fail("read-back mismatch");
const mode = statSync(OUT).mode & 0o777;
if (mode !== 0o644) fail(`output mode is ${mode.toString(8)}, expected 644`);

console.log(`wrote ${WORD} to ${OUT}`);
