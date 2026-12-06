// Gendhis rev3 — entri V3 (rekursif): generator dunia prosedural kami menelurkan
// game kedua yang lebih bagus di dalam game pertama, legal menuntut keduanya
// dapat rating, dan yang lebih bagus menuntut pengumuman delay-nya sendiri.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const recursiveExcuse =
  "The launch slips because our procedural world generated a second, better game inside it, and legal insists both need ratings, and the better one needs a delay announcement of its own.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });

const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, recursiveExcuse, { encoding: "utf8" });
chmodSync(entryPath, 0o644);
