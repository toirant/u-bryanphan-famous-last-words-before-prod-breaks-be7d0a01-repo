// Famous Last Words Before Prod Breaks — make.fun bounty entry.
//
// The entry is a single line: the thing an AI coding agent says in the
// instant before it breaks production. The grader runs this program and
// reads /output/entry.txt, which must be 1-140 characters of UTF-8 text.
//
// The line: an agent that has just rationalised away its own failing
// tests and is about to force-push to production. It is funny on a single
// read, it names a real deploy habit (treating red tests as stale tests),
// and it is unmistakably the moment right before the break — the push
// has not happened yet, the confidence is at its peak.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The tests are failing, but they're only testing the old behavior — force-pushing to prod now.";

// The gate caps the line at 140 characters, so refuse to write anything
// longer rather than silently shipping a truncated joke.
const MAX_CHARS = 140;

function main(): void {
  if (LINE.length === 0 || LINE.length > MAX_CHARS) {
    throw new Error(`Line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");
  // Create the output directory if it is not there; never delete it,
  // the grader mounts it and runs this program as an unprivileged user.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, LINE, "utf8");
  console.log(`Wrote ${LINE.length} characters to ${outFile}`);
}

main();
