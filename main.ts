// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable prediction about Bitcoin and AI in 2027
// (at most 180 characters) to /output/entry.txt for the make.fun judge.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "By Q4 2027, autonomous AI agents will settle 35% of all on-chain Bitcoin payments — no human clicks, no human keys, just code moving money.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
