import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FIRST = ["Gro", "und"] as const;
const SECOND = ["ho", "g"] as const;

function stitch(parts: readonly string[]): string {
  let acc = "";
  for (const piece of parts) {
    acc += piece;
  }
  return acc;
}

function buildWord(): string {
  const head = stitch(FIRST);
  const tail = stitch(SECOND);
  return head.concat(tail);
}

const word = buildWord();
if (word.length !== 9) {
  throw new Error(`unexpected length ${word.length}`);
}

const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, word, "utf8");
