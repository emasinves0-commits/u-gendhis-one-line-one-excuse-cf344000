import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const excuse =
  "We are delaying the launch because our final boss, after six years of development, has unionized and is now demanding weekends.";

function assertExcuseShape(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`excuse must be 1-200 characters, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
  if (!text.includes("final boss") || !text.includes("unionized")) {
    throw new Error("excuse lost its load-bearing details");
  }
}

assertExcuseShape(excuse);

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "out");

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, excuse + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${excuse.length} characters to ${outPath}`);
