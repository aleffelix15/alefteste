# Auditoria do Portfólio ALEF — 04/12/2026

> Escopo: código local, produção (`alefteste.vercel.app`), branch `alef-release-candidate`, demos publicadas e os 13 projetos da conta Vercel.
> **Design preservado:** por sua instrução, nenhuma mudança de design foi feita. A prova está na §5.1 (0 propriedades de estilo alteradas).
> **Nada foi publicado, commitado, enviado (push) ou alterado na Vercel.** As mudanças estão só no disco, na branch local `audit/2026-12-04` (criada a partir de `alef-release-candidate`, sem commit).

---

## 1. Diagnóstico geral e arquitetura

| Item | Situação |
|---|---|
| Raiz real | `Downloads/alefteste-main/alefteste-main` (pasta aninhada) |
| Git | Repositório **válido**. Ao começar: branch `alef-release-candidate`, commit `482baab`, sem alterações locais |
| Stack | React 18.3.1 · TypeScript 5.9 · Vite 6.4.5 · CSS próprio · site estático na Vercel · Node ≥ 20 (local: 26.13.1) |
| Dependências de runtime | só `react` e `react-dom` |
| Seções | Header (menu mobile com `inert`, focus trap, Esc) · Hero · faixa ticker · Projetos (3) · Sobre · Tecnologias (filtros) · Contato (copiar e-mail honesto) · Footer · 404 |
| Testes existentes | `npm test` (14 estáticos), `test:e2e` (Playwright/Chrome real com os cabeçalhos do `vercel.json`), `test:a11y` (axe), `audit:responsive`, `perf` |

**Correção importante sobre o checkup recebido:** o checkup dizia que a pasta local era a `main` do ZIP (`35c4cfc`). **Não é.** A pasta local já estava na `alef-release-candidate` (`482baab`), que já tinha corrigido os itens 4.1–4.7, 4.9–4.12 do checkup (NUDEMO sem "Ver código", domínio unificado, métricas removidas, CSP sem `style={}`, cópia de e-mail e download honestos, preloader removido, foto conceitual retirada). Esta auditoria verificou essas correções e partiu delas.

## 2. Comparação: ZIP/`main` × produção × `alef-release-candidate`

| Aspecto | Produção (`main` `35c4cfc`) — verificado no navegador | Local / RC (`482baab` + esta auditoria) |
|---|---|---|
| Deploy | Produção atual em `alefteste.vercel.app` | **Nunca promovido.** A prévia `alefteste-gozr2z82v-…vercel.app` exige login Vercel (Vercel Authentication ativo em todos os domínios exceto os de produção) — **não é pública** |
| Identidade | Escura, azul neon, tipografia "tech" | Editorial clara (marfim/tinta/lavanda), Instrument Serif + Manrope + IBM Plex Mono, retrato P&B |
| Hero | "12+ Repositórios", "3 Deploys Ativos", "14 Tecnologias", "full-stack robustas… arquiteturas escaláveis… alta performance" | Sem contadores; fatos verificáveis (3 demos públicas, React·TS, GO·BR); descrição de estudante/em formação |
| NUDEMO "Ver código" | `href` **nulo** (confirmado: `getAttribute('href') === null`) | Oculto; mostra "Código-fonte não publicado" |
| Canonical / OG | `portfolio-alef-felix.vercel.app` (domínio inativo) | `alefteste.vercel.app` em todos os metadados |
| Atributos `style` no DOM | 100 elementos (desktop) / 54 (mobile) | 0 |
| Ticker | "VERSO — LEITURA PROFUNDA", "DECODE — DESIGN GRÁFICO" (errado) | Descrições corretas |
| Tecnologias | Cita BioStudy, Loja & ConektaCell como repositórios | Indica onde cada tecnologia foi usada; privados marcados |
| Altura da página (390 px) | 11 980 px | 11 016 px |

**Escolha de base: `alef-release-candidate`.** Motivos: credibilidade (sem métricas infladas nem links quebrados), hierarquia tipográfica mais clara, contraste AA validado por axe, CSP estrita sem violações, e menos peso (CSS 25 kB vs 83 kB). A identidade da produção tem personalidade, mas comunica "template tech" e promete mais do que os projetos comprovam. Nada da produção valia ser trazido de volta.

Capturas: `docs/audit-2026-12-04/producao/` (produção) × `docs/screenshots/` (local).

## 3. Projetos na Vercel (13) — verificados pela API da Vercel e por HTTP/navegador

Todos os projetos têm **Vercel Authentication** ativa nos deploys de prévia (`all_except_custom_domains`): só o domínio de produção `*.vercel.app` é público.

| Projeto | Domínio público | HTTP | Último deploy de produção | Repositório GitHub | Classificação |
|---|---|---|---|---|---|
| alefteste | alefteste.vercel.app | 200 | `main` 35c4cfc (versão antiga) | público | O próprio portfólio |
| **verso** | verso-five-psi.vercel.app | 200 | **04/12/2026** `aad0ddb` "Remove 3D viewer… three.js" | público | **Principal** |
| **decode** | decode-ochre.vercel.app | 200 | `master` 814a23f | público | **Principal** |
| **nudem** | nudem.vercel.app | 200 | `main` bf0c1a6 | **privado** (404 público) | Secundário / conceito |
| alef-dev | alef-dev.vercel.app | 200 | `main` 50651e4 | público (alef.dev) | Antigo — portfólio anterior ("Backend Developer"); contradiz o posicionamento atual |
| ter | ter-five-psi.vercel.app | 200 | `main` 9e58717 ("Criar index.html") | privado | Estudo/protótipo ("Termômetro do Cotidiano", quiz sobre machismo) |
| appcurso | appcurso-five.vercel.app | 200 | `main` 9dd804c | privado | **Duplicado** — serve o próprio DECODE |
| loja-de-roupa | loja-de-roupa-iota.vercel.app | 200 | `main` 2e02a0f (Next.js) | privado | Protótipo para negócio real ("Rei Outlet", Senador Canedo) — **precisa de autorização** |
| v-rtice-62-e-commerce | v-rtice-62-e-commerce.vercel.app | 200 | `main` 6047d0a ("Ativou Lovable Cloud") | privado | Protótipo gerado com Lovable — autoria a esclarecer |
| kordx | kordx.vercel.app | 200 | `main` d29fdd7 (repo `kordk`) | privado | Landing de "agência" — protótipo |
| conektacell | conektacell.vercel.app | 200 | `main` 42a78f5 (Next.js) | privado | Site para negócio real (assistência técnica) — **precisa de autorização** |
| vertice-67 | vertice-67.vercel.app | **404** | `main` 4f18e26 ("Initial commit") | privado | Quebrado/abandonado |
| kordxweb | kordxweb.vercel.app | **404** | `main` d44fdbc ("primeiro commit") | privado | Quebrado / duplicado de kordx |

Capturas: `docs/audit-2026-12-04/vercel/<projeto>/` (somente na cópia local — não versionadas, pois incluem projetos que dependem de autorização para divulgação).

**Recomendação:** manter VERSO, DECODE e NUDEMO. ConektaCell e Rei Outlet poderiam virar casos fortes **se** forem trabalhos reais seus e os donos autorizarem a divulgação — hoje não entram. Os demais não agregam (duplicados, quebrados, protótipos ou gerados por ferramenta).

Achados dentro das demos (fora deste repositório):
- **DECODE:** o link "Conheça os canais digitais do Ligue 180 (Gov.br)" em `HelpScreen.jsx` aponta para `gov.br/mulheres/pt-br/central-de-atendimento-a-mulher-ligue-180`, que retorna **404**. A página oficial atual é `https://www.gov.br/mulheres/pt-br/ligue180` (200; confirma ligação gratuita, 24 h, e WhatsApp (61) 9610-0180). Os números 180 e 190 estão corretos. A "Saída Rápida" faz `location.replace("https://www.google.com.br")`: troca a página sem deixar entrada de "voltar", mas **não apaga o histórico** — a descrição do portfólio está coerente.
- **VERSO:** o campo *homepage* do repositório aponta para `verso-puce.vercel.app` (404). A página exibe depoimentos com cidade ("São Paulo", "Curitiba") em loja demonstrativa — parecem reais; recomendo marcar como fictícios.
- **NUDEMO:** título "Nubank Experience" e cartões chamados "Nubank"/"Ultravioleta" com botões "Abrir conta". Há aviso de "sem vínculo", mas o uso direto da marca é um risco de imagem/marca; considere um nome e marca fictícios.

## 4. Problemas encontrados (severidade e evidência)

| # | Sev. | Problema | Evidência | Status |
|---|---|---|---|---|
| 1 | Crítico | Produção ainda serve a versão antiga (métricas sem fonte, `href` nulo, canonical em domínio inativo) | Navegador + API Vercel | **Depende de você** (deploy) |
| 2 | Crítico | Currículo PDF com dados não confirmados e link para `github.com/aleffelix15/nudem` (404) | `docs/NEEDS_USER_INPUT.md` §2 | **Depende de você** |
| 3 | Alto | VERSO anunciado com Three.js/3D no portfólio, mas o 3D foi removido do VERSO em 04/12/2026 | Deploy `aad0ddb`; `package.json` do repositório sem `three` | **Corrigido** |
| 4 | Alto | LCP móvel ~3,7 s: o texto do hero só aparecia depois do JavaScript | `npm run perf` (3 execuções) | **Corrigido** (pré-renderização) — ver §7 |
| 5 | Alto | Link oficial do Ligue 180 no DECODE quebrado (404) | `curl` | Pendente — corrigir no repositório DECODE |
| 6 | Médio | No celular, o nome do autor não aparece na primeira tela (só "ALEF." e um título em inglês) | `docs/screenshots/mobile-home.png` | Sugestão — **não aplicada** (mudaria o design) |
| 7 | Baixo | CLS desktop 0,004 | `perf` | Passou a 0,000 com a pré-renderização |
| 8 | Médio | Imagens `studio-desk*` não usadas ainda eram publicadas | `grep` sem referências | **Arquivado** em `archive/legacy-images/` |
| 9 | Médio | Auditoria responsiva sem a largura 430 px | script | **Corrigido** (15 viewports) |
| 10 | Médio | Página móvel longa (~11 000 px) | `audit:responsive` | Melhoria sugerida (§9) |
| 11 | Médio | Título do hero em inglês num site em pt-BR | visual | Decisão sua (§6) |
| 12 | Baixo | `npm ci` avisa que o *postinstall* do esbuild não é executado (política do npm 11) | log | Sem impacto: build passa |

## 5. Melhorias realizadas e arquivos alterados

| Arquivo | Mudança |
|---|---|
| `src/data.ts` | VERSO: stack sem Three.js (com Vite 8), recurso 3D substituído por "testes com Vitest", decisão técnica registra a remoção do 3D; Tecnologias: Three.js só em NUDEMO; DECODE: Saída Rápida descrita como substituição da página pelo Google; Ligue 180 com "gratuito, 24 h, conferido em 04/12/2026"; `footerData.buildYear` |
| `src/entry-server.tsx` (novo) | Renderização da `App` para HTML no build |
| `scripts/prerender.mjs` (novo) | Gera o bundle SSR, injeta o HTML em `dist/index.html` e falha o build se o hero não estiver presente |
| `src/main.tsx` | `hydrateRoot` quando há HTML pré-renderizado; `createRoot` em `npm run dev` |
| `vite.config.ts` | `manualChunks` só no build do cliente |
| `package.json` | `build` = `tsc && vite build && node scripts/prerender.mjs` |
| `src/components/Footer.tsx` | Ano confirmado no navegador após hidratar (sem divergência de hidratação) |
| `scripts/e2e.mjs` | +2 testes: conteúdo visível sem JavaScript; hidratação sem erros |
| `scripts/responsive-audit.mjs` | +430×932 (15 viewports) |
| `scripts/compare-production.mjs` (novo) | Capturas de qualquer URL pública para comparação |
| `scripts/layout-snapshot.mjs`, `scripts/layout-diff.mjs` (novos) | Prova determinística de que o design não mudou (§5.1) |
| `public/images/studio-desk*` → `archive/legacy-images/` | Não usadas; arquivadas, não apagadas |
| `README.md`, `.github/workflows/ci.yml`, `docs/NEEDS_USER_INPUT.md` | Documentação atualizada |

Não alterado de propósito: identidade visual, CSS, componentes visuais e animações, PDF do currículo, `vercel.json` (já estrito), dependências (nenhuma atualização major: React 19 / Vite 8 / TS 7 não trazem correção necessária; 0 vulnerabilidades).

### 5.1 Garantia de que o design não mudou

As capturas de tela variam entre duas execuções do mesmo build (faixa animada, transições), então não servem como prova. Usei um snapshot determinístico: posição, tamanho e 19 propriedades de estilo computado (fonte, tamanho, cor, fundo, borda, espaçamento, opacidade, transformação…) de **todos os 595 elementos**, em 320, 390 e 1440 px, com movimento reduzido. Duas execuções do mesmo build dão 0 diferenças.

| Comparação | Resultado |
|---|---|
| Original `482baab` × só mudanças técnicas (pré-renderização, hidratação, ano do rodapé) | **0 diferenças** em 3 larguras |
| Original `482baab` × versão final | **0 propriedades de estilo alteradas.** 9 diferenças por largura, todas de **texto** corrigido: chips do VERSO ("Three.js" → "Vite 8", os chips se reorganizam na mesma linha), 1 decisão técnica do VERSO, linha do Ligue 180 e foco do repositório VERSO em Tecnologias. Altura da página idêntica |

Evidência: `docs/audit-2026-12-04/layout/` (`original-482baab.json`, `final.json`, `diff.txt`). Para repetir: `npm run build && node scripts/layout-snapshot.mjs a.json` em cada versão e `node scripts/layout-diff.mjs a.json b.json`.

## 6. Itens que dependem de confirmação sua

1. **Publicar a RC** (merge/deploy) — hoje a produção é a versão com problemas. Só com sua autorização.
2. **Currículo PDF**: todos os itens de `docs/NEEDS_USER_INPUT.md` §2 (PAX Psiquiatria, experiência na Max, data, link do NUDEMO, competências, foco suporte × desenvolvimento, UNIALFA).
3. **VERSO sem 3D**: a remoção é definitiva? (o portfólio já reflete o estado publicado). Corrigir o *homepage* do repositório para `verso-five-psi.vercel.app`.
4. **DECODE**: corrigir o link do Ligue 180 para `https://www.gov.br/mulheres/pt-br/ligue180`.
5. **NUDEMO**: manter o uso do nome "Nubank" ou trocar por marca fictícia? Tornar o repositório público?
6. **ConektaCell / Rei Outlet**: são trabalhos seus para negócios reais? Há autorização para divulgar?
7. **Next.js / Supabase** em Tecnologias: confirmar que vêm de projetos seus (Loja de Roupa, ConektaCell; Vértice 62 foi gerado no Lovable).
8. **"Disponível para oportunidades"** e **WhatsApp público** (`wa.me/55629…`): manter?
9. **Nome na primeira tela (mobile)** — sugestão não aplicada para não mudar o design.
10. **Título do hero em inglês** ("Building ideas into digital experiences."): é intencional? Alternativa: "Transformando ideias em experiências digitais."
11. **alef-dev.vercel.app** ("Backend Developer"): retirar do ar ou atualizar para não contradizer o portfólio.

## 7. Testes e métricas (antes × depois)

Ambiente: Windows 10, Node 26.13.1, npm 11.20, Chrome instalado via `playwright-core` (headless). Execução final após `rm -rf node_modules && npm ci`.

| Suíte | Antes (RC `482baab`) | Depois |
|---|---|---|
| `npm ci` | OK | OK |
| `npm test` | 14/14 | 14/14 |
| `npm run build` | OK | OK + pré-renderização (32,2 kB de HTML) |
| `npm run test:e2e` | 15/15 | **17/17** |
| `npm run test:a11y` (axe, WCAG 2.2 AA) | 0 violações (desktop, mobile, menu aberto) | 0 violações |
| `npm run audit:responsive` | 14/14 | **15/15** (sem overflow, imagens quebradas, erros de console ou violações de CSP; 0 alvos < 44 px) |
| `npm audit` / `--omit=dev` | 0 / 0 | 0 / 0 |

Performance (`npm run perf`, servidor local com os cabeçalhos do `vercel.json`, 3 execuções cada — indicativo, não é dispositivo real):

| Perfil | Antes | Depois |
|---|---|---|
| Desktop 1440 (sem throttling) — LCP | 0,65 / 0,78 / 0,68 s | 0,64 / 0,65 / 0,64 s |
| Desktop — CLS | 0,004 | **0,000** |
| Mobile 390, CPU 4× + 1,6 Mbps/150 ms — LCP | 3,86 / 3,73 / 3,67 s | **2,52 / 2,62 / 2,45 s** |
| Mobile — CLS | 0,000 | 0,000 |
| Mobile — TBT aprox. | 164–430 ms | 4–21 ms |

Leitura honesta: o LCP móvel caiu ~1,2 s e o TBT quase zerou, porque o HTML chega pronto e o React só hidrata. Sob esse perfil severo, o LCP ainda fica perto de 2,5 s (o elemento passa a ser o retrato). **Não medido:** PageSpeed Insights na URL real (exige deploy), Safari, Firefox e aparelhos físicos.

Uso do navegador: inspecionei produção, VERSO, DECODE e NUDEMO no navegador embutido do app; os testes automatizados usam `playwright-core` com o Chrome instalado. **A extensão Playwright MCP (`--extension` / `PLAYWRIGHT_MCP_EXTENSION_TOKEN`) não estava conectada nesta sessão** e não foi usada; nenhum token foi lido ou registrado. A prévia protegida não foi aberta (exige login; não usei link de compartilhamento para não criar acesso novo). O painel da Vercel foi consultado pela integração oficial (somente leitura).

## 8. Screenshots

- Produção atual: `docs/audit-2026-12-04/producao/desktop-1440-dobra.png`, `mobile-390-dobra.png`
- Local antes (RC): `docs/audit-2026-12-04/before/responsive/*.png` (14 viewports + menu)
- Local depois: `docs/screenshots/{desktop,mobile}-*.png` e `docs/screenshots/responsive/*.png` (15 viewports + menu)
- Demais projetos Vercel: `docs/audit-2026-12-04/vercel/*/` (somente local, não versionado)

## 9. Riscos remanescentes e checklist de publicação manual

Riscos:
1. Produção desatualizada até você publicar.
2. PDF baixável com dados não confirmados.
3. Uso da marca Nubank no NUDEMO.
4. Testado só em Chromium; nada em Safari/Firefox/aparelho real.
5. Página móvel longa — sugestão: mostrar 1–2 recursos por projeto e mover o resto para "Ver detalhes"; recolher a lista de Tecnologias por categoria.
6. Pré-renderização: componentes novos não podem ler `window`/`document` durante a renderização (documentado no README; o E2E de hidratação acusa).

Checklist (você executa):
- [ ] Revisar o diff da branch `audit/2026-12-04` e fazer o commit
- [ ] Responder os itens da §6 (principalmente o currículo)
- [ ] Merge para `main` → deploy de produção na Vercel
- [ ] `curl -I https://alefteste.vercel.app/` e `/curriculo-alef-felix.pdf`: CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP/CORP
- [ ] Console sem violações de CSP na URL real; "Ver código" do NUDEMO ausente
- [ ] PageSpeed Insights (mobile e desktop) na URL real
- [ ] Testar em iPhone (Safari) e Android (Chrome)
- [ ] Atualizar pré-visualização do link (debuggers de LinkedIn/WhatsApp) para a nova OG
- [ ] Corrigir o link do Ligue 180 no DECODE e o *homepage* do VERSO no GitHub
- [ ] Decidir sobre `alef-dev`, `appcurso`, `vertice-67` e `kordxweb` (duplicados/quebrados) na Vercel
