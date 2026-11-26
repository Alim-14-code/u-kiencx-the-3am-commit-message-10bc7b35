// The 3AM Commit Message — writes the entry to /output/entry.txt
// One line, at most 139 characters: a commit message typed by an AI coding
// agent at 3am after a long night of fixing its own bugs. The joke is the
// revert chain: each overnight "fix" only undid the previous one, until the
// agent realises the only bug left in the repo is itself.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 139;
const ENTRY =
  "fix: reverted my 2am fix that fixed my 1am fix that broke the thing that was never broken — I am the bug now";

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS || !ENTRY.trim()) {
  throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${ENTRY.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
