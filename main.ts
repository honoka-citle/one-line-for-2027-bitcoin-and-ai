// Entry for the make.fun bounty "One Line for 2027: Bitcoin and AI".
//
// The whole program is deliberately boring: the prediction is fixed text,
// so the only job is to land it, byte for byte, in entry.txt inside
// whatever output directory the harness points at. No clock, no randomness,
// no network — two runs always produce identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "By the end of 2027, more Bitcoin will move between AI agents paying each other for work than between humans tipping on social media - and almost nobody will notice the crossover.";

function main(): void {
  // || rather than ??: a set-but-empty MAKEFUN_OUTPUT_DIR should fall back
  // too, not resolve to a relative "entry.txt" in the working directory.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), PREDICTION + "\n", "utf8");
}

main();
