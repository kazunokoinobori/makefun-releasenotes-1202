// Release Notes From Real Life — one line, max 160 chars.
// Competition u-mgwals-release-notes-from-real-life-d5b2f040.
//
// The joke: a changelog entry that deprecates "I'll start Monday" the way
// a real release note deprecates a feature — and then, in flat factual
// release-note voice, tells users to migrate to "I'll start today,"
// which is also unsupported. Judge brief fit: reads as a real changelog
// line, names the concrete habit, funniest phrase last, zero self-help
// tone, nothing explained after the punch.
//
// Entry: a single line, 126 characters (within the 1–160 limit).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v0.9.8: Deprecated 'I'll start Monday.' Anyone still using it should migrate to 'I'll start today,' which is also unsupported.";

// Guard: the competition requires exactly one line of 1–160 characters.
const count = [...LINE].length;
if (count < 1 || count > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${count}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must not contain a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");
if (readFileSync(target, "utf8") !== LINE + "\n") {
  throw new Error("entry.txt does not match the line");
}
console.log(`entry.txt written: ${count} characters`);
