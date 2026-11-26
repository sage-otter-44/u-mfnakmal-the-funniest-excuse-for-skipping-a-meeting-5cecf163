import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest excuse for skipping a meeting: one tight line.
// Concrete scene (the 3pm) + a last-line twist that escalates:
// the meeting about cutting meetings just spawned a follow-up
// meeting to decide whether we need another meeting.
const excuse =
  "I can't make the 3pm — I'm stuck in the meeting about cutting meetings, and they just scheduled a follow-up to decide if we need another one.";

// The gate requires 1-200 characters; fail loudly instead of
// shipping an entry the scorer would refuse.
if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`excuse is ${excuse.length} characters, must be 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
