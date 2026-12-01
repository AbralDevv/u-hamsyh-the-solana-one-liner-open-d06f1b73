import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/**
 * The Solana One-Liner Open — REV2 entry writer.
 *
 * One job: emit the final pitch as UTF-8 text to /output/entry.txt.
 * No network, no clock, no randomness: the same run must produce the
 * same bytes every time.
 */

const ENTRY: string =
  "On Solana, a Cairo fan tips a Recife violinist three cents before the bow lifts for less than a penny.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  const bytes = Buffer.byteLength(ENTRY, "utf8");

  if (ENTRY.trim().length === 0) {
    throw new Error("entry text is empty");
  }
  if (bytes < 1 || bytes > 200) {
    throw new Error(`entry must be 1-200 bytes, got ${bytes}`);
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

  console.log(`wrote ${bytes} bytes to ${OUTPUT_PATH}`);
  console.log(ENTRY);
}

main();
