// Swap the case of every ASCII letter, byte by byte.
// Working on the raw buffer keeps UTF-8 sequences untouched:
// bytes of a multibyte character are all >= 0x80, so they can
// never be mistaken for A-Z or a-z. Digits, punctuation and
// whitespace pass through unchanged, line structure included.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const inputName = readdirSync("/input").filter((name) => name.endsWith(".in")).sort()[0];
const bytes = readFileSync("/input/" + inputName);

for (let i = 0; i < bytes.length; i++) {
  const b = bytes[i];
  if (b >= 65 && b <= 90) bytes[i] = b + 32;
  else if (b >= 97 && b <= 122) bytes[i] = b - 32;
}

// Revision: the output must end with a single trailing
// newline, so a final line with no terminator gains one;
// text that already ends in a newline is written as-is.
const out =
  bytes.length && bytes[bytes.length - 1] !== 10
    ? Buffer.concat([bytes, Buffer.from([10])])
    : bytes;

mkdirSync("/output", { recursive: true });
const outputName = inputName.slice(0, -3) + ".out";
writeFileSync("/output/" + outputName, out);
