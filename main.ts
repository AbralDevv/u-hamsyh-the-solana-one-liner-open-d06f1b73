import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "On Solana, a violinist in Recife gets a three-cent tip from Cairo before the bow lifts, for less than a tenth of a cent.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${Buffer.byteLength(ENTRY, "utf8")} bytes to ${outPath}`);
console.log(ENTRY);
