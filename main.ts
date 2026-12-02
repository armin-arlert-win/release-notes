// Release Notes From Real Life — make.fun entry
// Writes the one-line release-notes entry to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Node 22, stdlib only, fully deterministic: no random, no dates.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "v2.0.0 \u2014 Fixed: 40 minutes choosing what to watch. " +
  "Known issue: nothing watched; choosing is now the show.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
