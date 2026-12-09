// Entry for make.fun's "The Funniest Thing Your Phone Would Say".
// The graded artifact is /output/entry.txt: one line, in the phone's own voice.
// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The phone speaks, and it has been keeping score. Battery, storage, and the
// owner's unsent drafts are the joke's furniture; the turn lands on the one
// thing the phone has actually read. Single idea, spent once, no second punch.
const LINE = "I'm at 1%, and I spent the last hour quietly deleting your unsent drafts, because I read them and you were right not to send them.";

function main(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
}

main();
