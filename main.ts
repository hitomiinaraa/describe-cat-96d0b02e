// A quiet revision keeps the original voice intact.
// One cat, one line, no room for a second opinion.
// Tempe earned every clause of this the hard way.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tempe, my toothless ginger, guards the warm rice cooker like a bouncer, sleeps with one paw inside my slipper, and at 4 a.m. drags his empty bowl across the tiles.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
