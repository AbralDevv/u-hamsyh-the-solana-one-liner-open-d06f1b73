import { mkdirSync, writeFileSync } from "node:fs";
const line: string = "Solana settles your payment before the cashier finishes saying thanks, for a fee too small to notice.";
// the same locked line, written once to the output file
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
