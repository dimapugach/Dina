// Verifies that RU and HE dictionaries have exactly the same keys as EN and no empty strings.
// (TypeScript already enforces the shape at build time; this gives a readable report.)
import { readFileSync } from "node:fs";

const keysOf = (file) => {
  const src = readFileSync(new URL(`../src/lib/i18n/dictionaries/${file}.ts`, import.meta.url), "utf8");
  const keys = new Set();
  const stack = [];
  for (const line of src.split("\n")) {
    const open = line.match(/^\s*([A-Za-z0-9_]+):\s*\{\s*$/);
    const leaf = line.match(/^\s*([A-Za-z0-9_]+):\s*["'`]/);
    if (open) stack.push(open[1]);
    else if (leaf) keys.add([...stack, leaf[1]].join("."));
    if (/^\s*\},?\s*$/.test(line)) stack.pop();
    if (/:\s*["']{2}\s*,?\s*$/.test(line)) console.warn(`${file}: empty value at line: ${line.trim()}`);
  }
  return keys;
};
const en = keysOf("en");
let bad = 0;
for (const loc of ["ru", "he"]) {
  const k = keysOf(loc);
  const missing = [...en].filter((x) => !k.has(x));
  const extra = [...k].filter((x) => !en.has(x));
  if (missing.length || extra.length) { bad++; console.log(`${loc}: missing ${missing.length}, extra ${extra.length}`, missing.slice(0, 20), extra.slice(0, 20)); }
  else console.log(`${loc}: OK (${k.size} keys)`);
}
process.exit(bad ? 1 : 0);
