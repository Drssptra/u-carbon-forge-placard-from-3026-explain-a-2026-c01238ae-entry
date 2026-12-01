import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "A 2026 household kept one of these beside the sofa: a plastic slab of numbered buttons for changing television channels, its volume-down key permanently sticky from a decade of spilled drinks, because a remote was only ever replaced once it stopped working entirely.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SENTENCE, { encoding: "utf8" });
chmodSync(outPath, 0o644);
