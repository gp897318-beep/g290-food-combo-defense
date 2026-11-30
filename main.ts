import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line defense of a weird food combo: watermelon with yellow mustard.
// The vinegar bite cuts the sweetness; the second beat is memory, not shock.
const entry =
  "Watermelon with yellow mustard works because the mustard's vinegar bite slices the melon's sugar clean in half, and after eleven slices my grandmother still calls it her summer salad, not a dare.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
