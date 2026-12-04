/**
 * Pré-renderização estática (SSG) da página inicial.
 * Executado por `npm run build` depois do build do cliente:
 *   1. gera um bundle SSR de src/entry-server.tsx em dist-ssr/ (temporário);
 *   2. renderiza <App /> para HTML;
 *   3. injeta o HTML em dist/index.html dentro de <div id="root">.
 * Objetivo: o texto e o retrato do hero aparecem antes do JavaScript (LCP),
 * e o conteúdo fica legível para buscadores e para quem está sem JS.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const OUT = "dist-ssr";
await build({
  logLevel: "warn",
  build: { ssr: "src/entry-server.tsx", outDir: OUT, emptyOutDir: true, copyPublicDir: false },
});

const entry = fs.readdirSync(OUT).find((f) => /^entry-server\.(m?js)$/.test(f));
if (!entry) throw new Error("prerender: bundle SSR não encontrado em dist-ssr/");
const { render } = await import(pathToFileURL(path.resolve(OUT, entry)).href);
const appHtml = render();

const indexPath = "dist/index.html";
const html = fs.readFileSync(indexPath, "utf8");
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error("prerender: marcador <div id=\"root\"></div> ausente em dist/index.html");
if (!appHtml.includes('id="hero-title"')) throw new Error("prerender: HTML gerado não contém o hero");
fs.writeFileSync(indexPath, html.replace(marker, `<div id="root">${appHtml}</div>`));
fs.rmSync(OUT, { recursive: true, force: true });
console.log(`prerender: dist/index.html com ${(appHtml.length / 1024).toFixed(1)} kB de HTML pré-renderizado.`);
