/** Gera apple-touch-icon.png, favicon-32x32.png e favicon.ico (PNG embutido) na identidade ALEF. */
import fs from "node:fs";
import { findBrowser } from "./lib/browser.mjs";
const { chromium } = await import("playwright-core");
const browser = await chromium.launch({ headless: true, executablePath: findBrowser() });
const svg = fs.readFileSync("public/favicon.svg", "utf8");
async function render(size, file) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(`<style>html,body{margin:0;background:#171717}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
  const buf = await page.screenshot({ clip: { x: 0, y: 0, width: size, height: size } });
  fs.writeFileSync(file, buf);
  await page.close();
  return buf;
}
await render(180, "public/apple-touch-icon.png");
const png32 = await render(32, "public/favicon-32x32.png");
// ICO com um único PNG 32×32 embutido
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header[6] = 32; header[7] = 32; header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(png32.length, 14); header.writeUInt32LE(22, 18);
fs.writeFileSync("public/favicon.ico", Buffer.concat([header, png32]));
await browser.close();
console.log("ícones gerados");
