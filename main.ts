import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "At 2am, Maya deletes the agent's third redesign of her invoicing app — by end of 2027, humans still ship better everyday apps because taste, not speed, decides what people keep.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
