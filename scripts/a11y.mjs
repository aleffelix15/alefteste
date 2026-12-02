/** Auditoria automatizada WCAG 2.2 AA com axe-core (desktop, mobile e menu aberto). */
import fs from "node:fs";
import { open, BASE } from "./lib/browser.mjs";
const axeSrc = fs.readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const { browser, close } = await open();
let total = 0;
async function scan(label, page) {
  await page.addScriptTag({ content: axeSrc });
  const r = await page.evaluate(() => axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] } }));
  console.log(`${label}: ${r.violations.length} violações · ${r.passes.length} regras OK · ${r.incomplete.length} para revisão manual`);
  for (const v of r.violations) {
    total++;
    console.log(`  ✗ [${v.impact}] ${v.id}: ${v.help}`);
    v.nodes.slice(0, 4).forEach((n) => console.log(`      ${n.target.join(" ")}  ${(n.failureSummary || "").split("\n")[1] ?? ""}`));
  }
}
for (const [label, opts, menu] of [
  ["Desktop 1440", { viewport: { width: 1440, height: 900 } }, false],
  ["Mobile 390", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, false],
  ["Mobile 390 + menu aberto", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, true],
]) {
  const ctx = await browser.newContext({ ...opts, bypassCSP: true });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((e) => e.classList.add("is-visible")));
  if (menu) { await page.locator(".menu-toggle").click(); await page.waitForTimeout(500); }
  await page.waitForTimeout(800);
  await scan(label, page);
  await ctx.close();
}
await close();
process.exit(total ? 1 : 0);
