import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// The entry: one line, the funniest excuse a human gives for missing a
// deadline — the file was done, but a toddler renamed it, so it could not
// be found before the deadline. Exactly 113 characters, one line.
const ENTRY_LINE =
  "Sorry, boss — the file was done, then my toddler renamed it 'poopoo_final_FINAL2' and I couldn't find it in time.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters,
// not only white space. Fail loudly here rather than shipping a bad file.
const MIN_CHARS = 1;
const MAX_CHARS = 120;

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function validateLine(line: string): void {
  const chars = [...line];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(
      `Entry must be ${MIN_CHARS}–${MAX_CHARS} characters, got ${chars.length}.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only white space.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
}

function clearOutputDir(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  // Clear only the CONTENTS of /output. The directory itself is the
  // grader's mount point and must never be removed.
  for (const name of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
  }
}

function main(): void {
  validateLine(ENTRY_LINE);
  clearOutputDir();
  writeFileSync(OUTPUT_FILE, ENTRY_LINE, "utf8");
  // Read back what was written and confirm it is exactly the entry.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== ENTRY_LINE) {
    throw new Error("Wrote entry.txt, but its contents do not match the entry.");
  }
}

main();
