// Gold or Bitcoin: One Line, One Year Out
// Writes a single-line entry to /output/entry.txt (gate: UTF-8, 1-140 chars).
// Deterministic, no network, Node 22 stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin: a year from now, a credibly capped asset no government can dilute beats gold, whose mined supply still grows roughly 1.5% a year.";

const outDir = "/output";
const outPath = `${outDir}/entry.txt`;

// Gate self-check (RULES.txt): UTF-8, 1-140 chars, not only whitespace, one line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} chars, gate requires 1-140`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
