import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I'll eat three peas for three more pages — see, the numbers match.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
