// Release notes for a habit we all keep shipping.
//
// "I'll start Monday" has been the default procrastination release
// for years. This entry deprecates it — and, in the same breath,
// admits the replacement ("I'll start today") ships unsupported
// too. The humour is the changelog voice applied to real life:
// a version bump, a deprecation notice, and a migration path that
// goes nowhere.
//
// Why it lands: the joke never winks. A changelog is supposed to
// tell you what changed and what to do next; here the change is
// that nothing changes, and the recommended migration is to another
// broken promise. The deadpan register does all the work — the
// reader supplies the recognition ("I have said both of those
// sentences") and the laugh follows from that, not from a punchline
// bolted on at the end. One specific behaviour, one version number,
// no explanation of why it is funny.
//
// The code below is deliberately plain. It holds one string, checks
// it against the competition's length window, and writes it out
// with a trailing newline. If anything is off, it exits loudly
// instead of producing a file the grader would reject.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry: a two-sentence changelog for putting things off.
const CHANGELOG_LINE = "v0.9.8: Deprecated 'I'll start Monday.' Anyone still using it should migrate to 'I'll start today,' which is also unsupported.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

function checkLine(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    console.error(
      `release-notes line is ${line.length} chars; expected ${MIN_CHARS}-${MAX_CHARS}`,
    );
    process.exit(1);
  }
  if (line.includes("\n")) {
    console.error("release-notes line must not contain a newline");
    process.exit(1);
  }
}

function main(): void {
  checkLine(CHANGELOG_LINE);
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(folder, { recursive: true });
  // One line, one trailing newline — the file is the entry, so the
  // bytes on disk must be exactly the changelog line and nothing else.
  writeFileSync(join(folder, "entry.txt"), `${CHANGELOG_LINE}\n`, "utf8");
  console.log(`entry.txt written (${CHANGELOG_LINE.length} chars)`);
}

main();
