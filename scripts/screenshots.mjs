/** Captura as telas de revisão visual em docs/screenshots/. Requer `npm run build`. */
import fs from "node:fs";
import { open, BASE } from "./lib/browser.mjs";
const OUT = "docs/screenshots";
fs.mkdirSync(OUT, { recursive: true });
const { browser, close } = await open();
const sets = [
  ["desktop", { viewport: { width: 1440, height: 900 } }],
  ["mobile", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }],
];
for (const [name, opts] of sets) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.evaluate(() => document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager")));
  for (const [id, file] of [["abertura", "home"], ["projetos", "projetos"], ["sobre", "sobre"], ["tecnologias", "tecnologias"], ["contato", "contato"]]) {
    await page.evaluate((i) => document.getElementById(i).scrollIntoView({ behavior: "instant" }), id);
    await page.waitForTimeout(900);
    await page.screenshot({ path: `${OUT}/${name}-${file}.png` });
  }
  if (name === "mobile") {
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.locator(".menu-toggle").click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/mobile-menu.png` });
  }
  await page.goto(`${BASE}/rota-inexistente`);
  await page.screenshot({ path: `${OUT}/${name}-404.png` });
  await ctx.close();
}
await close();
console.log("capturas em", OUT);
