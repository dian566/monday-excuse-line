// Entry program for make.fun "The Monday Excuse Line".
// Writes a single line (at most 160 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My tokenizer never learned the word 'Monday', so I output a polite 404 and start the week on Tuesday.";

// The bounty gate only accepts UTF-8 text of 1 to 160 characters,
// and rejects text that is only white space.
const MAX_LENGTH = 160;

if (ENTRY.length < 1 || ENTRY.length > MAX_LENGTH) {
  throw new Error(`entry must be 1-${MAX_LENGTH} characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
