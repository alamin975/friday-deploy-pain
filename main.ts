import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "I deployed on Friday at 4:59, then spent my weekend as unpaid tech support for a bug I introduced as a 'quick fix'.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
console.log(line.length);
