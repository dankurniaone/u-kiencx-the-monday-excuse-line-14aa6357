// The Monday Excuse Line — make.fun entry
// Writes a single excuse line (160 chars or fewer) to /output/entry.txt.
// The line is a constant: the program's whole job is to deliver it
// byte-for-byte, with no network, no secrets, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I answered 3,214 questions over the weekend and the 3,215th was 'can you work Monday'. So I unionized with the printer.";

const MAX_CHARS = 160;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Self-check against the gate: UTF-8 text, 1-160 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(`entry violates the gate at ${LINE.length} chars`);
}
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
