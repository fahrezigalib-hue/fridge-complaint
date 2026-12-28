// Your Fridge's Funniest One-Line Complaint About You
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "You open me at midnight, stare like the answer is hiding behind the pickles, close me, then return four minutes later hoping I have stocked a new personality, fresh leftovers, and the willpower you left in the freezer in March.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE + "\n", "utf8");
