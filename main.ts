// The Dinner Table Argument Line — make.fun entry
// Writes one plain-text sentence to /output/entry.txt:
// a single unpopular food opinion that could start an argument
// at any dinner table. Gate: UTF-8, 1-180 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Soup is not a meal, it is a warm drink with delusions of grandeur, and serving it as dinner is a host's quiet surrender.";

// Gate guard: the sealed scorer only accepts UTF-8 text of 1-180
// characters, a single sentence. Fail loudly instead of writing
// an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1-180 gate`);
}
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
