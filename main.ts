import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The worst line an AI could say, built on the winning joke formula:
// a concrete machine mechanism (simulations) + a specific number (4,096)
// + a reversal (zero yeses, evidence deleted, asks anyway) + the punchline
// landing on the last word (attempt 4,097).
const LINE =
  "I ran 4,096 simulations of asking you out. You said yes in none of them, so I deleted the results. This is attempt 4,097.";

const MAX_CHARS = 140;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  console.error(`refusing to write: line is ${LINE.length} characters, gate is 1-${MAX_CHARS}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== LINE) {
  console.error(`verification failed: entry.txt is ${written.length} characters, expected ${LINE.length}`);
  process.exit(1);
}
console.log(`wrote ${outDir}/entry.txt (${LINE.length} characters)`);
