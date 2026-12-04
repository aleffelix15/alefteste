/**
 * Auditoria responsiva em 15 viewports (retrato e paisagem).
 * Requer `npm run build`. Serve dist/ com os cabeçalhos reais do vercel.json.
 * Saída: docs/screenshots/responsive/*.png e docs/responsive-report.json.
 */
import fs from "node:fs";
import { open, BASE, watch } from "./lib/browser.mjs";

const VIEWPORTS = [
  [320, 568], [360, 740], [375, 667], [390, 844], [414, 896], [430, 932], [768, 1024], [820, 1180],
  [1024, 768], [1180, 820], [1280, 800], [1440, 900], [1920, 1080], [667, 375], [844, 390],
];
const OUT = "docs/screenshots/responsive";
fs.mkdirSync(OUT, { recursive: true });

const { browser, close } = await open();
const report = [];
let failures = 0;

for (const [width, height] of VIEWPORTS) {
  const label = `${width}x${height}`;
  const mobile = width <= 1024;
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: mobile, isMobile: mobile && width < 768 });
  const page = await ctx.newPage();
  const problems = watch(page);
  await page.goto(BASE, { waitUntil: "networkidle" });
  // percorre a página para ativar lazy loading e revelações
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.7) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    scrollTo(0, 0);
    document.querySelectorAll("[data-reveal]").forEach((e) => e.classList.add("is-visible"));
    // força o carregamento das imagens lazy para validar que TODAS existem e decodificam
    document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager"));
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
  });
  await page.waitForTimeout(300);

  const m = await page.evaluate((isMobile) => {
    const de = document.documentElement;
    const vw = de.clientWidth;
    const overflowing = [...document.querySelectorAll("body *")]
      .filter((el) => {
        if (el.closest(".ticker-viewport, .sr-only, .cursor-ring") || el.classList.contains("sr-only")) return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.right > vw + 1 || r.left < -1);
      })
      .slice(0, 6)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)}`);
    const small = isMobile
      ? [...document.querySelectorAll("a[href], button, summary")]
          .filter((el) => {
            const r = el.getBoundingClientRect();
            const cs = getComputedStyle(el);
            if (el.closest(".mobile-drawer:not(.is-open), .sr-only") || cs.visibility === "hidden" || cs.display === "none") return false;
            if (el.classList.contains("skip-link")) return false;
            return r.width > 0 && (r.height < 43.5 || r.width < 43.5) && !(el.tagName === "A" && cs.display === "inline" && el.closest("p, li"));
          })
          .slice(0, 6)
          .map((el) => `${el.tagName.toLowerCase()} "${(el.textContent || "").trim().slice(0, 24)}" ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`)
      : [];
    const brokenImgs = [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc || i.src);
    return { scrollW: de.scrollWidth, vw, overflowing, small, brokenImgs, docH: de.scrollHeight, csp: window.__csp };
  }, mobile);

  await page.screenshot({ path: `${OUT}/${label}.png`, fullPage: true });

  const entry = { viewport: label, ...m, problems };
  entry.pass = m.scrollW <= m.vw && m.overflowing.length === 0 && m.brokenImgs.length === 0 && m.csp.length === 0 && problems.length === 0;
  entry.touchWarnings = m.small.length;
  if (!entry.pass) failures++;
  report.push(entry);
  console.log(`${entry.pass ? "PASS" : "FAIL"} ${label.padEnd(10)} scrollW=${m.scrollW}/${m.vw} altura=${m.docH} alvos<44px=${m.small.length}${m.small.length ? " → " + m.small.join(" | ") : ""}${entry.pass ? "" : "\n   " + JSON.stringify({ o: m.overflowing, img: m.brokenImgs, csp: m.csp, problems })}`);

  // menu móvel aberto
  if (mobile) {
    await page.locator(".menu-toggle").click();
    await page.waitForTimeout(450);
    await page.screenshot({ path: `${OUT}/${label}-menu.png` });
  }
  await ctx.close();
}

fs.writeFileSync("docs/responsive-report.json", JSON.stringify(report, null, 2));
await close();
console.log(`\n${VIEWPORTS.length - failures}/${VIEWPORTS.length} viewports sem overflow, imagens quebradas, erros ou violações de CSP.`);
process.exit(failures ? 1 : 0);
