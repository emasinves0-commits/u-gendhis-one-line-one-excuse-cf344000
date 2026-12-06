// Gendhis one-line-one-excuse entrypoint — cure rewrite (thinking_revised).
// Deterministic: writes the single-line excuse to entry.txt in the output dir.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const unionizedBossExcuse =
  "We are delaying the launch because our final boss, after six years of development, has unionized and is now demanding weekends.";

function resolveOutputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return "./out";
  }
}

function assertSingleLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be exactly one line");
  }
  if (line.trim().length === 0) {
    throw new Error("excuse must not be blank");
  }
  if (line.length > 200) {
    throw new Error(`excuse too long: ${line.length} chars`);
  }
}

function emitExcuseFile(): string {
  assertSingleLine(unionizedBossExcuse);
  const outDir = resolveOutputDirectory();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, unionizedBossExcuse + "\n", { encoding: "utf8", mode: 0o644 });
  return target;
}

const writtenPath = emitExcuseFile();
console.log(`wrote ${unionizedBossExcuse.length} chars to ${writtenPath}`);
