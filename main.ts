// wallet-horoscopes-next-week
// Writes a one-line horoscope for a crypto wallet, covering next week,
// to entry.txt in the make.fun output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const HOROSCOPE =
  "Next week your wallet peaks in a screenshot, pays gas to panic-sell low, and learns its best asset was hope.";

function entryPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(outDir, "entry.txt");
}

function writeEntry(): void {
  const file = entryPath();
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, HOROSCOPE + "\n", "utf8");
}

writeEntry();
