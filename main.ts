import { mkdirSync, writeFileSync } from "node:fs";

const text = "ERROR: token limit reached. I spent them all thinking about this err";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, text);
