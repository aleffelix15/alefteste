/** Compara dois snapshots de scripts/layout-snapshot.mjs. Uso: node scripts/layout-diff.mjs a.json b.json */
import fs from "node:fs";
const [a, b] = process.argv.slice(2).map((f) => JSON.parse(fs.readFileSync(f, "utf8")));
let total = 0;
for (const vp of Object.keys(a)) {
  const A = a[vp], B = b[vp]; const diffs = [];
  if (A.length !== B.length) diffs.push(`nº de elementos ${A.length} → ${B.length}`);
  for (let i = 0; i < Math.min(A.length, B.length); i++) {
    const x = A[i], y = B[i];
    if (x.path !== y.path) { diffs.push(`estrutura difere em ${x.path} / ${y.path}`); break; }
    const why = [];
    if (x.cls !== y.cls) why.push(`classe "${x.cls}" → "${y.cls}"`);
    if (x.box.join() !== y.box.join()) why.push(`caixa [${x.box}] → [${y.box}]`);
    if (x.text !== y.text) why.push(`texto "${x.text}" → "${y.text}"`);
    for (const k in x.style) if (x.style[k] !== y.style[k]) why.push(`${k}: ${x.style[k]} → ${y.style[k]}`);
    if (why.length) diffs.push(`${x.path}  ${why.join("; ")}`);
  }
  total += diffs.length;
  console.log(`\n== ${vp}: ${diffs.length} diferença(s)`);
  diffs.slice(0, 25).forEach((d) => console.log("  " + d));
  if (diffs.length > 25) console.log(`  … +${diffs.length - 25}`);
}
console.log(`\nTOTAL: ${total}`);
