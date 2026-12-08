// BTC Tomorrow: Sharpest Price Call Wins
// Entry program: prints tomorrow's BTC call and writes it to /output/entry.txt
// when that directory exists (the grader sandbox provides it).

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The frozen final call: direction, price path, catalyst, invalidation.
// Do not edit this string — it is the judged entry text.
const CALL =
  "By Dec. 10 00:00 UTC, BTC will slice through $45,850 daily support and hit " +
  "$45,000 as the Dec. 9 19:00 UTC FOMC lifts its 2027 dot plot to two more " +
  "hikes, fueling USD strength. Invalidated on any 1-hour BTC/USD close above $49,000.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The gate accepts UTF-8 text of 1 to 400 characters; refuse to emit
// anything outside it rather than silently submitting an invalid entry.
function validateCall(text: string): void {
  if (text.length < 1 || text.length > 400) {
    throw new Error(`call is ${text.length} characters, outside the 1-400 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("call is only whitespace");
  }
}

// Write the call (one line + trailing newline) to /output/entry.txt.
// Returns true when written, false when /output is absent (local runs).
// A real write failure is fatal: a silent miss would cost the entry.
function writeOutput(text: string): boolean {
  if (!existsSync(OUTPUT_DIR)) {
    return false;
  }
  try {
    mkdirSync(OUTPUT_DIR, { recursive: true });
    writeFileSync(OUTPUT_FILE, text + "\n", "utf8");
    return true;
  } catch (err) {
    console.error(`failed to write ${OUTPUT_FILE}: ${(err as Error).message}`);
    process.exit(1);
  }
}

function main(): void {
  validateCall(CALL);
  process.stdout.write(CALL + "\n");
  writeOutput(CALL);
}

main();
