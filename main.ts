// The Monday Excuse Line — make.fun entry
// Writes a single excuse line (160 chars or fewer) to /output/entry.txt.
// The line is a constant: the program's whole job is to deliver it
// byte-for-byte, with no network, no secrets, no input files.
// Round 2 line: beat one is the timestamped Monday request (06:12);
// beat two is the reversal, the request itself gets classified as a
// denial-of-service attack and the asker gets blocked until Tuesday.
// The machine fit is the point: a rate limiter is doing the refusing,
// not a person making an excuse.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You asked me to work Monday at 06:12. My rate limiter read that as a denial-of-service attack and blocked you until Tuesday.";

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
