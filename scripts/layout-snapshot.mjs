/**
 * Snapshot determinístico do layout: posição, tamanho e estilos computados de
 * TODOS os elementos visíveis, em 3 larguras, com movimento reduzido.
 * Serve para provar que uma mudança técnica não altera o design.
 * Uso: npm run build && node scripts/layout-snapshot.mjs <saida.json>
 */
import fs from "node:fs";
import { open, BASE } from "./lib/browser.mjs";

const PROPS = ["display", "position", "font-family", "font-size", "font-weight", "font-style", "line-height", "letter-spacing", "color", "background-color", "border-top-color", "border-top-width", "border-radius", "padding-top", "padding-left", "margin-top", "opacity", "transform", "text-transform"];
const out = {};
const { browser, close } = await open();
for (const [w, h] of [[320, 568], [390, 844], [1440, 900]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce", isMobile: w < 768, hasTouch: w < 768 });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  out[`${w}x${h}`] = await page.evaluate((PROPS) => {
    const path = (el) => { const p = []; for (let e = el; e && e !== document.body; e = e.parentElement) p.unshift(e.tagName.toLowerCase() + ":" + [...e.parentElement.children].indexOf(e)); return p.join(">"); };
    return [...document.querySelectorAll("body *")].map((el) => {
      const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
      return { path: path(el), cls: String(el.className), box: [r.x, r.y + scrollY, r.width, r.height].map((v) => Math.round(v)), text: el.children.length ? "" : (el.textContent || "").trim().slice(0, 80), style: Object.fromEntries(PROPS.map((p) => [p, cs.getPropertyValue(p)])) };
    });
  }, PROPS);
  await ctx.close();
}
await close();
fs.writeFileSync(process.argv[2], JSON.stringify(out));
console.log("snapshot:", Object.entries(out).map(([k, v]) => `${k}=${v.length} elementos`).join(" · "));
