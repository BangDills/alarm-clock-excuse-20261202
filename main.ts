import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "You didn't sleep through me. You looked me dead in the eye, hit snooze, and made a decision.";

if (EXCUSE.length < 1 || EXCUSE.length > 100) {
  throw new Error(`excuse must be 1..100 chars, got ${EXCUSE.length}`);
}
if (/[\r\n]/.test(EXCUSE)) throw new Error("excuse must be a single line");

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const file = join(dir, "entry.txt");
mkdirSync(dir, { recursive: true });
writeFileSync(file, EXCUSE, "utf8");
console.log(`wrote ${EXCUSE.length} chars to ${file}`);
