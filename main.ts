// Funniest Excuse for Skipping a Meeting
// Writes a single line — the funniest excuse for skipping a meeting —
// to /output/entry.txt, where the sealed gate scorer checks it is
// UTF-8 text of 1 to 140 characters and not only white space.
//
// The line: deadpan, specific, and something a person would really say.
// A smart lock deciding its owner no longer lives there is absurd, fresh,
// and lands in one breath — no wasted words before the joke.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry, can't make it — I'm locked out because my smart lock just decided I don't live here anymore.";

if (EXCUSE.length < 1 || EXCUSE.length > 140) {
  throw new Error(`excuse must be 1-140 characters, got ${EXCUSE.length}`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("excuse must not be only white space");
}
if (EXCUSE.includes("\n")) {
  throw new Error("excuse must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`wrote ${EXCUSE.length} characters to /output/entry.txt`);
