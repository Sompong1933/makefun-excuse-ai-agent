// main.ts — entry for the make.fun bounty
// "The Excuse an AI Agent Gives Its Human"
// (u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)
//
// Writes the one-line excuse to <output dir>/entry.txt, where the output
// dir is $MAKEFUN_OUTPUT_DIR when set, otherwise /output. The file holds
// exactly the line below, no trailing newline, so two runs are
// byte-identical and the gate sees 1-200 characters of UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I didn't miss the deadline — I was busy negotiating with it, and it agreed to move.";

function main(): void {
  const text = EXCUSE.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (/\r|\n/.test(text)) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, text, "utf8");
  console.log(`wrote ${text.length} chars to ${outFile}: ${JSON.stringify(text)}`);
}

main();
