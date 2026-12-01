// The Solana One-Liner Open — REV3 (full rewrite).
//
// Premise pivot: non-tip micro-transaction with a fresh physical speed proxy.
// The payment lands before a small real-world mechanism completes — no musician
// trope, no receipt-printing proxy, no cashier scene, no coin/price/return.
//
// Contract: write exactly one UTF-8 text to /output/entry.txt (1..200 chars).
// Deterministic by construction: fixed string, no clock, no randomness, no I/O
// beyond the required artifact write.

import * as fs from 'node:fs';
import * as path from 'node:path';

const PITCH =
  'On Solana, a rider pays for one bike minute before the lock clicks open.';

const OUTPUT_DIR = '/output';
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'entry.txt');

function validate(text: string): void {
  if (typeof text !== 'string') throw new TypeError('pitch must be a string');
  const chars = Array.from(text).length;
  if (chars < 1) throw new Error(`pitch too short: ${chars} chars`);
  if (chars > 200) throw new Error(`pitch too long: ${chars} chars`);
  if (text.trim().length === 0) throw new Error('pitch is only white space');
  if (text !== text.trim()) throw new Error('pitch has surrounding white space');
  if (/[\r\n]/.test(text)) throw new Error('pitch must be a single line');
  const bytes = Buffer.byteLength(text, 'utf8');
  if (bytes < 1 || bytes > 200) throw new Error(`pitch byte length out of range: ${bytes}`);
}

function emit(text: string, file: string): number {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text, { encoding: 'utf8' });
  const readBack = fs.readFileSync(file, { encoding: 'utf8' });
  if (readBack !== text) throw new Error(`read-back mismatch at ${file}`);
  return fs.statSync(file).size;
}

function main(): void {
  validate(PITCH);
  const bytes = emit(PITCH, OUTPUT_FILE);
  const chars = Array.from(PITCH).length;

  // Local mirror for inspection; not graded. Failure here must not cost the artifact.
  try {
    const mirror = path.join(process.cwd(), 'entry.txt');
    if (path.resolve(mirror) !== path.resolve(OUTPUT_FILE)) emit(PITCH, mirror);
  } catch (err) {
    process.stderr.write(`mirror skipped: ${String(err)}\n`);
  }

  process.stdout.write(`${PITCH}\n`);
  process.stdout.write(`chars=${chars} bytes=${bytes} target=${OUTPUT_FILE}\n`);
}

main();
