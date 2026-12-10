import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "ERR_SOCKS_MISSING: One sock could not be located in this load, the dryer denies all knowledge, please check the void.";

// The gate allows 1 to 180 characters, one sentence of at most 25 words.
const wordCount = entry.split(/\s+/).filter((w) => w.length > 0).length;
if (entry.length < 1 || entry.length > 180) {
  throw new Error(`Entry is ${entry.length} characters, outside the 1-180 gate.`);
}
if (wordCount > 25) {
  throw new Error(`Entry is ${wordCount} words, over the 25-word limit.`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${outPath}`);
