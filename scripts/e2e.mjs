/**
 * Testes de experiência real (Chrome + playwright-core) sobre dist/ servido com os
 * cabeçalhos do vercel.json. Requer `npm run build`. Uso: npm run test:e2e
 */
import assert from "node:assert";
import fs from "node:fs";
import { open, BASE, watch } from "./lib/browser.mjs";

const { browser, close } = await open();
let passed = 0;
const failed = [];

async function test(name, fn, ctxOptions = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, acceptDownloads: true, ...ctxOptions });
  const page = await ctx.newPage();
  const problems = watch(page);
  try {
    await fn(page, ctx, problems);
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (e) {
    console.log(`  ✗ ${name}\n      ${String(e.message).split("\n")[0]}`);
    failed.push(name);
  }
  await ctx.close();
}
const go = (page, p = "/") => page.goto(BASE + p, { waitUntil: "networkidle" });

console.log("=== E2E ===");

await test("Home renderiza, sem erros de console/rede e sem violações de CSP", async (page, _c, problems) => {
  await go(page);
  assert.match(await page.title(), /ALEF/);
  assert.strictEqual(await page.locator("h1").count(), 1);
  assert.match(await page.locator("h1").innerText(), /Building ideas/);
  await page.mouse.move(300, 300); // aciona o cursor (setProperty via CSSOM)
  await page.mouse.move(420, 380);
  await page.evaluate(() => scrollTo(0, 1200));
  await page.waitForTimeout(400);
  assert.deepStrictEqual(await page.evaluate(() => window.__csp), [], "violações de CSP");
  assert.deepStrictEqual(problems, []);
});

await test("Imagens e fontes carregam; fontes do site são locais", async (page) => {
  const reqs = [];
  page.on("request", (r) => reqs.push(r.url()));
  await go(page);
  await page.evaluate(async () => {
    document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager"));
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
  });
  assert.strictEqual(await page.evaluate(() => [...document.images].filter((i) => i.naturalWidth === 0).length), 0);
  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return ["Instrument Serif", "Manrope", "IBM Plex Mono"].map((f) => [f, document.fonts.check(`16px "${f}"`)]);
  });
  for (const [f, ok] of fonts) assert.ok(ok, `fonte ${f} não carregou`);
  assert.ok(reqs.every((u) => u.startsWith(BASE) || u.startsWith("data:")), "requisição externa encontrada");
});

await test("Navegação principal leva às seções e marca a ativa", async (page) => {
  await go(page);
  for (const [label, id] of [["Projetos", "projetos"], ["Sobre", "sobre"], ["Tecnologias", "tecnologias"], ["Contato", "contato"]]) {
    await page.locator(".desktop-nav").getByRole("link", { name: label }).click();
    await page.waitForFunction((i) => location.hash === `#${i}`, id);
    await page.waitForTimeout(900);
    const top = await page.evaluate((i) => Math.round(document.getElementById(i).getBoundingClientRect().top), id);
    assert.ok(top < 200 && top > -200, `#${id} fora da viewport (top=${top})`);
    assert.match(await page.locator(".nav-link.is-active").innerText(), new RegExp(label));
  }
});

await test("Menu mobile: abre, foca, prende foco, fecha com Esc e navega", async (page) => {
  await go(page);
  const toggle = page.locator(".menu-toggle");
  assert.ok(await toggle.isVisible());
  assert.strictEqual(await toggle.getAttribute("aria-expanded"), "false");
  assert.strictEqual(await page.locator("#mobile-nav-drawer a:visible").count(), 0, "drawer fechado não deve expor links");
  await toggle.click();
  assert.strictEqual(await toggle.getAttribute("aria-expanded"), "true");
  await page.waitForTimeout(400);
  assert.ok(await page.evaluate(() => document.getElementById("mobile-nav-drawer").contains(document.activeElement)), "foco deve ir para o menu");
  // Tab repetido nunca escapa do conjunto toggle + drawer
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press("Tab");
    assert.ok(await page.evaluate(() => document.activeElement.closest("#mobile-nav-drawer, .header-right")), "foco escapou do menu");
  }
  await page.keyboard.press("Escape");
  assert.strictEqual(await toggle.getAttribute("aria-expanded"), "false");
  assert.ok(await page.evaluate(() => document.activeElement.classList.contains("menu-toggle")), "foco deve voltar ao botão");
  await toggle.click();
  await page.waitForTimeout(400);
  await page.locator("#mobile-nav-drawer").getByRole("link", { name: "Contato" }).click();
  await page.waitForFunction(() => location.hash === "#contato");
  assert.strictEqual(await toggle.getAttribute("aria-expanded"), "false");
}, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

await test("Projetos: links de demo, 'Ver código' somente com repositório, alternar capturas e detalhes", async (page) => {
  await go(page);
  const cards = page.locator("article.project");
  assert.strictEqual(await cards.count(), 3);
  const expected = { verso: true, decode: true, nudemo: false };
  for (const [id, hasRepo] of Object.entries(expected)) {
    const c = page.locator(`#projeto-${id}`);
    const live = await c.getByRole("link", { name: /Ver demonstração/ }).getAttribute("href");
    assert.match(live, /^https:\/\/[a-z0-9.-]+\.vercel\.app\/?$/);
    const code = c.getByRole("link", { name: /Ver código/ });
    assert.strictEqual(await code.count(), hasRepo ? 1 : 0, `${id}: "Ver código"`);
    if (hasRepo) assert.match(await code.getAttribute("href"), /^https:\/\/github\.com\/aleffelix15\/\w+$/);
  }
  // capturas
  const nud = page.locator("#projeto-nudemo");
  const before = await nud.locator(".project-shot img").getAttribute("alt");
  await nud.getByRole("button", { name: "App" }).click();
  assert.notStrictEqual(await nud.locator(".project-shot img").getAttribute("alt"), before);
  assert.strictEqual(await nud.getByRole("button", { name: "App" }).getAttribute("aria-pressed"), "true");
  // detalhes
  const btn = nud.getByRole("button", { name: /detalhes/i });
  assert.strictEqual(await btn.getAttribute("aria-expanded"), "false");
  assert.ok(!(await nud.locator(".case-panel").isVisible()));
  await btn.click();
  assert.ok(await nud.locator(".case-panel").isVisible());
  assert.match(await nud.locator(".case-panel").innerText(), /limitações/i);
});

await test("Tecnologias: filtros alteram a lista; detalhes dos repositórios abrem", async (page) => {
  await go(page);
  const count = () => page.locator(".tech-item").count();
  const freq = await count();
  await page.getByRole("button", { name: /Todas/ }).click();
  assert.ok((await count()) > freq);
  await page.getByRole("button", { name: /Já usei em projetos/ }).click();
  assert.ok((await count()) < (await page.locator(".tier-btn").count()) + 20);
  await page.locator(".repos summary").click();
  assert.ok(await page.locator(".repos li").first().isVisible());
});

await test("Copiar e-mail: sucesso real, fallback e falha honesta", async (page, ctx) => {
  await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: BASE });
  await go(page);
  const status = page.locator(".copy-status");
  await page.getByRole("button", { name: "Copiar e-mail" }).click();
  await page.waitForFunction(() => document.querySelector(".copy-status")?.textContent);
  assert.match(await status.innerText(), /copiado/i);
  assert.strictEqual(await page.evaluate(() => navigator.clipboard.readText()), "aleffelix81@gmail.com");
  // sem Clipboard API → fallback execCommand
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", { value: undefined, configurable: true });
    window.__copied = null;
    document.execCommand = (cmd) => {
      window.__copied = document.activeElement?.value ?? document.querySelector(".clipboard-proxy")?.value ?? "ok";
      return true;
    };
  });
  await page.getByRole("button", { name: "Copiar e-mail" }).click();
  assert.match(await status.innerText(), /copiado/i);
  // tudo falha → NÃO pode dizer "copiado"
  await page.evaluate(() => {
    document.execCommand = () => false;
  });
  await page.getByRole("button", { name: "Copiar e-mail" }).click();
  const txt = await status.innerText();
  assert.doesNotMatch(txt, /E-mail copiado para/i);
  assert.match(txt, /Não foi possível copiar/);
  assert.match(txt, /aleffelix81@gmail\.com/);
});

await test("Contato: mailto, WhatsApp, GitHub e LinkedIn corretos", async (page) => {
  await go(page);
  const c = page.locator("#contato");
  assert.strictEqual(await c.getByRole("link", { name: /Abrir no e-mail/ }).getAttribute("href"), "mailto:aleffelix81@gmail.com");
  assert.match(await c.getByRole("link", { name: /WhatsApp/ }).getAttribute("href"), /^https:\/\/wa\.me\/55\d{10,11}\?text=/);
  assert.strictEqual(await c.getByRole("link", { name: /^GitHub/ }).getAttribute("href"), "https://github.com/aleffelix15");
  assert.match(await c.getByRole("link", { name: /LinkedIn/ }).getAttribute("href"), /^https:\/\/www\.linkedin\.com\/in\//);
});

await test("Currículo: baixa o PDF real com o nome correto e abre na visualização", async (page, ctx) => {
  await go(page);
  const [dl] = await Promise.all([page.waitForEvent("download"), page.locator("#contato").getByRole("link", { name: /Currículo em PDF/ }).click()]);
  assert.strictEqual(dl.suggestedFilename(), "Curriculo-Alef-Felix.pdf");
  const file = await dl.path();
  assert.strictEqual(fs.readFileSync(file).subarray(0, 5).toString(), "%PDF-");
  assert.match(await page.locator("#contato .cv-status").innerText(), /Download iniciado/);
  const res = await ctx.request.get(`${BASE}/curriculo-alef-felix.pdf`);
  assert.strictEqual(res.status(), 200);
  assert.match(res.headers()["content-type"], /application\/pdf/);
  assert.strictEqual(res.headers()["x-content-type-options"], "nosniff");
  const view = page.locator("#contato").getByRole("link", { name: /Visualizar/ });
  assert.strictEqual(await view.getAttribute("href"), "/curriculo-alef-felix.pdf");
  assert.strictEqual(await view.getAttribute("target"), "_blank");
});

await test("Currículo: falha de rede mostra erro e NÃO afirma download", async (page) => {
  await go(page);
  await page.route("**/curriculo-alef-felix.pdf", (r) => r.abort());
  await page.locator("#contato").getByRole("link", { name: /Currículo em PDF/ }).click();
  await page.waitForFunction(() => /Não foi possível/.test(document.querySelector("#contato .cv-status")?.textContent ?? ""));
  assert.doesNotMatch(await page.locator("#contato .cv-status").innerText(), /iniciado/);
});

await test("Teclado: skip-link, foco visível e ordem lógica", async (page) => {
  await go(page);
  await page.keyboard.press("Tab");
  assert.match(await page.evaluate(() => document.activeElement.textContent), /Pular para o conteúdo/);
  await page.keyboard.press("Enter");
  assert.strictEqual(await page.evaluate(() => location.hash), "#conteudo");
  for (let i = 0; i < 6; i++) await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => {
    const s = getComputedStyle(document.activeElement);
    return parseFloat(s.outlineWidth) > 0 && s.outlineStyle !== "none";
  });
  assert.ok(outline, "elemento focado sem indicador visível");
});

await test("Cursor nativo nunca é escondido e anel respeita reduced-motion", async (page) => {
  await go(page);
  assert.notStrictEqual(await page.evaluate(() => getComputedStyle(document.body).cursor), "none");
  assert.notStrictEqual(await page.evaluate(() => getComputedStyle(document.querySelector("a")).cursor), "none");
  const ctx2 = await browser.newContext({ reducedMotion: "reduce" });
  const p2 = await ctx2.newPage();
  await p2.goto(BASE, { waitUntil: "networkidle" });
  assert.strictEqual(await p2.evaluate(() => getComputedStyle(document.querySelector("[data-cursor-ring]")).display), "none");
  assert.strictEqual(await p2.evaluate(() => document.querySelectorAll("[data-reveal]:not(.is-visible)").length), 0, "conteúdo oculto com reduced-motion");
  await ctx2.close();
});

await test("Sem overflow horizontal em 320px", async (page) => {
  await go(page);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
}, { viewport: { width: 320, height: 568 } });

await test("Página 404 responde 404 com marca ALEF e link de volta", async (page) => {
  const res = await page.goto(`${BASE}/nao-existe`);
  assert.strictEqual(res.status(), 404);
  assert.match(await page.locator("h1").innerText(), /não existe/);
  assert.strictEqual(await page.getByRole("link", { name: /Voltar ao início/ }).getAttribute("href"), "/");
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  assert.strictEqual(bg, "rgb(246, 244, 240)");
});

await test("Cabeçalhos de segurança presentes na resposta final", async (page, ctx) => {
  const h = (await ctx.request.get(BASE + "/")).headers();
  const csp = h["content-security-policy"];
  assert.ok(csp && !/unsafe-eval|unsafe-inline/.test(csp), "CSP");
  for (const k of ["strict-transport-security", "x-frame-options", "x-content-type-options", "referrer-policy", "permissions-policy", "cross-origin-opener-policy"]) assert.ok(h[k], k);
  assert.match((await ctx.request.get(BASE + "/assets/" + fs.readdirSync("dist/assets").find((f) => f.endsWith(".js")))).headers()["cache-control"] ?? "", /immutable/);
});

await test("HTML pré-renderizado: hero e projetos visíveis sem JavaScript", async (page) => {
  await page.goto(BASE, { waitUntil: "load" });
  await assert.doesNotReject(page.locator("#hero-title").waitFor({ state: "visible", timeout: 3000 }));
  assert.match(await page.locator("#hero-title").innerText(), /Building ideas/);
  assert.equal(await page.locator("article.project").count(), 3, "3 projetos no HTML estático");
}, { javaScriptEnabled: false });

await test("Hidratação sem divergências (sem erros de React no console)", async (page) => {
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error" || /hydrat/i.test(m.text())) errors.push(m.text()); });
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  assert.deepEqual(errors, []);
  assert.match(await page.locator(".footer-bottom").innerText(), new RegExp(String(new Date().getFullYear())));
});

await close();
console.log(`\nE2E: ${passed} passaram, ${failed.length} falharam.`);
process.exit(failed.length ? 1 : 0);
