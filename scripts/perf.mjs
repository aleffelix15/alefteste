/** Mede LCP, CLS, TBT (long tasks) e peso transferido da Home. Requer `npm run build`. */
import { open, BASE } from "./lib/browser.mjs";
const { browser, close } = await open();
const profiles = [
  ["Desktop 1440×900 (sem throttling)", { viewport: { width: 1440, height: 900 } }, null],
  ["Mobile 390×844, CPU 4× + rede 4G lenta", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, { cpu: 4, down: 1.6 * 1024 * 1024 / 8, latency: 150 }],
];
for (const [name, opts, thr] of profiles) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  if (thr) {
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: thr.cpu });
    await cdp.send("Network.enable");
    await cdp.send("Network.emulateNetworkConditions", { offline: false, downloadThroughput: thr.down, uploadThroughput: thr.down / 4, latency: thr.latency });
  }
  await page.addInitScript(() => {
    window.__m = { lcp: 0, cls: 0, tbt: 0, inp: 0 };
    new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__m.lcp = e.startTime))).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__m.cls += e.value; })).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__m.tbt += Math.max(0, e.duration - 50)))).observe({ type: "longtask", buffered: true });
    new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__m.inp = Math.max(window.__m.inp, e.duration)))).observe({ type: "event", durationThreshold: 16, buffered: true });
  });
  let bytes = 0;
  page.on("response", async (r) => { try { bytes += (await r.body()).length; } catch {} });
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(2500);
  // interações para o INP: abrir/fechar detalhes e filtro
  await page.evaluate(() => document.getElementById("projetos").scrollIntoView());
  await page.waitForTimeout(500);
  await page.locator(".disclosure").first().click();
  await page.waitForTimeout(300);
  const m = await page.evaluate(() => window.__m);
  console.log(`${name}\n  LCP ${(m.lcp / 1000).toFixed(2)} s | CLS ${m.cls.toFixed(3)} | TBT≈${Math.round(m.tbt)} ms | pior evento (INP aprox.) ${Math.round(m.inp)} ms | transferido ${(bytes / 1024).toFixed(0)} kB`);
  await ctx.close();
}
await close();
