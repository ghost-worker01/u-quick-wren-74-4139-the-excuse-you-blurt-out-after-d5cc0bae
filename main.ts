// The Excuse You Blurt Out After Wiping Production
// Writes exactly one line (137 chars, 139 bytes, no trailing newline)
// to $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic, no network.
// Gate: entry.txt must be UTF-8, 1-140 chars, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The replica worked perfectly \u2014 it copied my DROP TABLE to every region in 0.4 seconds. Honestly, the most reliable thing we ever shipped.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
