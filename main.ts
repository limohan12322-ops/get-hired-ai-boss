import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Hire me: I run sub-agents in parallel, write down what my context window will forget, and never say 'done' without the test output and the part I couldn't verify.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf-8");
console.log(line);
