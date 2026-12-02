import fs from "node:fs";
import { startServer } from "../serve-dist.mjs";

export const BASE = "http://127.0.0.1:4173";

export function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);
  const found = candidates.find((c) => fs.existsSync(c));
  if (!found) throw new Error("Chrome/Edge não encontrado. Defina CHROME_PATH.");
  return found;
}

/** Sobe o servidor (se necessário) e abre o navegador. Requer `npm run build` antes. */
export async function open() {
  if (!fs.existsSync("dist/index.html")) throw new Error("dist/ ausente. Execute `npm run build` antes.");
  const { chromium } = await import("playwright-core");
  let server = null;
  try {
    server = await startServer(4173);
  } catch (e) {
    if (e.code !== "EADDRINUSE") throw e; // já existe um servidor de dist/ rodando
  }
  const browser = await chromium.launch({ headless: true, executablePath: findBrowser() });
  return {
    browser,
    async close() {
      await browser.close();
      server?.close();
    },
  };
}

/** Coleta erros de console, falhas de rede e violações de CSP de uma página. */
export function watch(page) {
  const problems = [];
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") problems.push(`console.${m.type()}: ${m.text()}`);
  });
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) => problems.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`));
  page.on("response", (r) => {
    if (r.status() >= 400) problems.push(`http ${r.status()}: ${r.url()}`);
  });
  page.addInitScript(() => {
    window.__csp = [];
    document.addEventListener("securitypolicyviolation", (e) =>
      window.__csp.push(`${e.violatedDirective} ${e.blockedURI} ${e.sourceFile ?? ""}:${e.lineNumber ?? ""}`)
    );
  });
  return problems;
}
