import { mkdirSync, writeFileSync } from "node:fs";
const shortsOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const shortsEntry = "H0-2 06:00 alarm,balance moved:'My AI farmed while I slept—how much?'loop. C word×word 60pt low-center,numbers/verbs yellow. B2-8 02:00/03:30/05:00 acts;8-14 loss rehook;14-21 bal;21-27 payoff;27-30 Q→frame1. T Runway9:16,ElevenLabs1.1x,CapCut,gaps≤.4s. S locks fixed,swap nums.";
mkdirSync(shortsOutDir, { recursive: true });
writeFileSync(`${shortsOutDir}/entry.txt`, shortsEntry + "\n", "utf8");
