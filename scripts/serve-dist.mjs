import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");

const MIME = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp",
  ".avif": "image/avif", ".ico": "image/x-icon", ".woff2": "font/woff2", ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8", ".xml": "application/xml",
};

/**
 * Serve dist/ aplicando as MESMAS regras de `headers` e `cleanUrls` do vercel.json,
 * para que os testes de navegador validem a CSP e os cabeçalhos reais.
 * (HSTS/upgrade-insecure-requests são ignorados pelo navegador em http://localhost.)
 */
export function startServer(port = 4173) {
  const config = JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8"));
  const rules = (config.headers ?? []).map((r) => ({ re: new RegExp(`^${r.source}$`), headers: r.headers }));
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
    let file = path.join(DIST, urlPath === "/" ? "index.html" : urlPath);
    if (!file.startsWith(DIST)) { res.writeHead(403).end(); return; }
    if (!path.extname(file) && fs.existsSync(`${file}.html`)) file += ".html";
    const found = fs.existsSync(file) && fs.statSync(file).isFile();
    const headers = {};
    for (const rule of rules) if (rule.re.test(urlPath)) for (const h of rule.headers) headers[h.key] = h.value;
    if (!found) {
      res.writeHead(404, { ...headers, "Content-Type": MIME[".html"] });
      res.end(fs.readFileSync(path.join(DIST, "404.html")));
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(file)] ?? "application/octet-stream", ...headers });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", () => resolve(server));
  });
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, "/")}` || process.argv[1]?.endsWith("serve-dist.mjs")) {
  const port = Number(process.env.PORT ?? 4173);
  startServer(port).then(() => console.log(`dist em http://127.0.0.1:${port}`));
}
