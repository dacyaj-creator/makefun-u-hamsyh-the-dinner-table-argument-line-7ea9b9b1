// Entry for make.fun competition u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// ("The Dinner Table Argument Line").
//
// The program contract is program/v1: the grader runs this file with
// Node 22.18+ (Node runs the TypeScript as-is) in a no-network sandbox
// and reads the single line this program writes to /output/entry.txt.
// The text must be UTF-8, 1-180 characters, one line, at most 25 words:
// a single unpopular opinion about food, sharp enough to start an
// argument at a dinner table.
//
// The line below is the entry itself. It is written to /output/entry.txt
// exactly as-is, with no trailing newline, so the file holds one line
// and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I'm not saying I'm right — I'm saying the potatoes agree with me, and they've been here longer than your opinion.";

// Guard the output contract: the gate rejects an empty, whitespace-only,
// or over-180-character entry, so fail loudly here instead of writing one.
if (!ENTRY.trim() || ENTRY.length > 180) {
  throw new Error("ENTRY must be 1-180 non-blank characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
