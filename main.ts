import * as fs from "fs";

const word = "Hovercraft";
const outPath = "/output/entry.txt";

// Gate check: exactly one word, up to 30 characters, no spaces or punctuation.
if (!/^[A-Za-z]+$/.test(word) || word.length > 30) {
  throw new Error(`entry must be a single word of at most 30 letters, got: ${JSON.stringify(word)}`);
}

fs.writeFileSync(outPath, word, { encoding: "utf8", mode: 0o644 });
fs.chmodSync(outPath, 0o644);
console.log(`wrote ${word.length}-letter entry to ${outPath}`);
