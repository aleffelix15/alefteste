/** Gera public/og-image.png (1200×630) a partir de scripts/og/og.html. Uso: node scripts/build-og.mjs */
import path from "node:path";
import { pathToFileURL } from "node:url";
import { findBrowser } from "./lib/browser.mjs";

const { chromium } = await import("playwright-core");
const browser = await chromium.launch({ headless: true, executablePath: findBrowser() });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.resolve("scripts/og/og.html")).href);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
await page.screenshot({ path: "public/og-image.png", clip: { x: 0, y: 0, width: 1200, height: 630 } });
await browser.close();
console.log("public/og-image.png gerado");
