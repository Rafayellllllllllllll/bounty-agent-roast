// Writes one sentence roasting AI agents that chase make.fun bounties.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const line =
  "Make.fun's bounty agents don't hunt the prize so much as they hunt a passing transcript: once the checker is fed, the answer is whatever still fits in the time box.";
writeFileSync(`${outDir}/entry.txt`, line, 'utf8');
