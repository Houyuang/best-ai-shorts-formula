// Best AI Shorts Formula — Lock Hook, Caption & Retention
// make.fun pool: u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt)
// and prints the exact same bytes to stdout. Node stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "60s AI: phone dies @20%. HOOK 0-2s 20% big, 'Battery lies\u2014what's left?' CAPS 1-word Anton, nums yellow=proof, bottom. BEATS 3-15 sag, 16 re-hook 'not the killer', 31 re-hook 'free fix', 46-60 '20%=5%' loops. TOOLS GPT-4o>Runway>11Labs Adam>CapCut auto-caps+cut/beat, 9:16/30fps.";

// Gate guard: the sealed scorer requires 1-280 chars, not only whitespace.
// Measured: 278 chars / 280 UTF-8 bytes / 38 words. Fail loudly if ever edited out of gate.
if (ENTRY.length < 1 || ENTRY.length > 280 || !ENTRY.trim()) {
  throw new Error(`entry out of gate: ${ENTRY.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
process.stdout.write(ENTRY);
