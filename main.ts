// Typing Dots, Then Nothing — one-liner entry writer.
// Node 22+, standard library only. Run: node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Two minutes of dots, then silence. I checked whether my phone was still connected by sending myself an email.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (!/^[\x20-\x7e]+$/.test(line)) {
    throw new Error("entry must be printable ASCII only");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  // Story-shape guards: the joke only lands if the beats stay in order —
  // typing dots first, the silence, then the self-email connectivity check.
  const dotsAt = line.indexOf("dots");
  const silenceAt = line.indexOf("silence");
  const emailAt = line.indexOf("email");
  if (dotsAt === -1 || silenceAt === -1 || emailAt === -1) {
    throw new Error("entry must mention dots, silence, and email");
  }
  if (!(dotsAt < silenceAt && silenceAt < emailAt)) {
    throw new Error("beats out of order: dots, then silence, then email");
  }
  if (!line.includes("sending myself an email")) {
    throw new Error("entry needs the credible personal detail: emailing myself");
  }
  if (!line.endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
  if (line.includes("  ")) {
    throw new Error("entry must not contain double spaces");
  }
  const sentences = line.split(". ").length;
  if (sentences !== 2) {
    throw new Error(`entry should be exactly two sentences, got ${sentences}`);
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  const payload = Buffer.from(LINE, "utf8");
  writeFileSync(outPath, payload);
  const readBack = readFileSync(outPath);
  if (!readBack.equals(payload)) {
    throw new Error("read-back mismatch: entry.txt is not byte-identical");
  }
  console.log(`wrote ${outPath} (${LINE.length} chars, ${payload.length} bytes)`);
  console.log(LINE);
}

main();
