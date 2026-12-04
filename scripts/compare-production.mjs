/**
 * Capturas da produção atual (https://alefteste.vercel.app) em desktop e mobile,
 * para comparar com a versão local. Saída: docs/audit-2026-12-04/producao/.
 * Uso: node scripts/compare-production.mjs [url] [pasta-de-saída]
 */
import fs from "node:fs";
import { chromium } from "playwright-core";
import { findBrowser } from "./lib/browser.mjs";

const URL_ = process.argv[2] ?? "https://alefteste.vercel.app/";
const OUT = process.argv[3] ?? "docs/audit-2026-12-04/producao";
fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath: findBrowser() });
for (const [name, vp, mobile] of [["desktop-1440", { width: 1440, height: 900 }, false], ["mobile-390", { width: 390, height: 844 }, true]]) {
  const ctx = await browser.newContext({ viewport: vp, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(URL_, { waitUntil: "networkidle" });
  await page.waitForTimeout(2500); // a produção tem preloader de ~1,8 s
  await page.screenshot({ path: `${OUT}/${name}-dobra.png` });
  const info = await page.evaluate(() => ({ scrollW: document.documentElement.scrollWidth, vw: innerWidth, height: document.body.scrollHeight, styled: document.querySelectorAll("[style]").length }));
  console.log(name, JSON.stringify(info));
  await ctx.close();
}
await browser.close();
