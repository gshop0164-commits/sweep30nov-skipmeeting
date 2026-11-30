// Funniest Excuse for Skipping a Meeting
// Writes a single line — the funniest excuse for skipping a meeting —
// to /output/entry.txt, where the sealed gate scorer checks it is
// UTF-8 text of 1 to 140 characters and not only white space.
//
// The line: deadpan, specific, and something a person would really say.
// A smart lock deciding its owner no longer lives there is absurd, fresh,
// and lands in one breath — no wasted words before the joke. The judge
// weighs, in order: is it really an excuse, is it the bigger laugh, does
// it sound like something a person would say, is it fresh, does it land
// tight. This line is built to clear all five: a real reason to miss the
// meeting, a surprising twist, spoken like a text to a colleague, a reason
// nobody has heard a hundred times, and 99 characters with nothing wasted.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry, can't make it — I'm locked out because my smart lock just decided I don't live here anymore.";

// The gate counts the file's characters, so the line must be exactly what
// is written: no leading/trailing space, no trailing newline, one line.
if (EXCUSE !== EXCUSE.trim()) {
  throw new Error("excuse must not start or end with white space");
}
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
console.log(EXCUSE);
