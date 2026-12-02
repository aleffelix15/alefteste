# ALEF — Auditoria Pré-Lançamento

> Documento vivo. A seção 1 foi escrita **antes** de qualquer modificação (Fase 0).
> As seções seguintes registram correções, evidências e o veredito final.

---

## 1. Diagnóstico inicial (Fase 0)

### 1.1 Estado do projeto

| Item | Situação encontrada |
|---|---|
| Local | `alefteste-main/alefteste-main` (pasta aninhada) |
| Git | **Não é um repositório Git** — não há histórico nem como identificar alterações locais do usuário. Por isso nenhum arquivo foi apagado sem arquivamento: assets substituídos foram movidos para `archive/`. |
| Stack | React 18.3.1 · TypeScript 5.9 · Vite 6.4.5 · CSS próprio · deploy estático Vercel (`vercel.json`, `cleanUrls`) |
| Node local | v26.13.1 / npm 11.20 (CI usa Node 22) |
| `node_modules` | Ausente — instalado com `npm ci` (lockfile íntegro) |
| Dependências de produção | apenas `react` e `react-dom` |
| Scripts | `dev`, `build` (`tsc --noEmit && vite build`), `preview`, `test` (verificação estática), `audit:responsive` (Playwright — não instalado) |

### 1.2 Linha de base (antes das alterações)

| Comando | Resultado |
|---|---|
| `npm ci` | OK (aviso: script `postinstall` do esbuild bloqueado pela política do npm 11; build funciona assim mesmo) |
| `npm test` | 8/8 passaram — **apenas checagens de strings em arquivos**, nenhum teste de experiência real |
| `npm run build` | OK — JS 89.8 kB + vendor 141.6 kB, CSS 82.7 kB (gzip 14.9 kB) |
| `npm audit` / `--omit=dev` | 0 vulnerabilidades |
| `npm run audit:responsive` | Não executável: Playwright ausente |

### 1.3 Inventário de funcionalidades

Preloader (cortina ~1,8 s na 1ª visita) · cursor editorial · header fixo com indicador de seção ativa e menu mobile (focus trap, Esc) · Hero com retrato, contadores animados e CTAs · faixa ticker com pausa · Projetos (3 cases, troca de capturas, estudo de caso expansível, links de demo/código) · Sobre (fotos, timeline de processo) · Tecnologias (filtros por nível/categoria/repositório, FLIP) · Contato (copiar e-mail, mailto, WhatsApp, GitHub, LinkedIn, CV) · Footer (relógio BRT, navegação) · 404 estática · `trackEvent` (stub, nenhum provedor de analytics carregado).

### 1.4 Verificação externa de links (02/12/2026, `curl`)

| URL | Status |
|---|---|
| verso-five-psi.vercel.app | 200 |
| decode-ochre.vercel.app | 200 |
| nudem.vercel.app | 200 |
| github.com/aleffelix15/verso | 200 |
| github.com/aleffelix15/decode | 200 |
| **github.com/aleffelix15/nudem** | **404** (privado ou inexistente) |
| **github.com/aleffelix15/biomed** (BioStudy) | **404** |
| github.com/aleffelix15/alef.dev | 200 |
| **portfolio-alef-felix.vercel.app** (domínio canônico) | **404** — não há deploy ativo nesse endereço |
| LinkedIn | 999 (bloqueio anti-bot; não verificável automaticamente) |

API pública do GitHub: **6 repositórios públicos** (alef.dev, Aleffelix15, alefteste, decode, linkeindprofile, verso). O repositório `verso` declara como homepage `verso-puce.vercel.app` (404), diferente do link usado no portfólio (`verso-five-psi`, 200).

Stack do VERSO conferida no `package.json` do repositório: React 19.2, TanStack Start, Tailwind CSS 4, Three.js 0.186 + R3F, Framer Motion, Zod, Vitest, SDK Mercado Pago — **Supabase não aparece nas dependências**.

### 1.5 Problemas encontrados

#### BLOQUEADOR

1. **NUDEMO — "Ver código" sem destino.** `repoUrl` não existe no objeto, mas `ProjectsChapter.tsx` sempre renderiza o link → `href` indefinido. O repositório `nudem` responde 404.
2. **Métricas sem fonte.** Hero exibe contadores animados "12+ Repositórios", "3 Deploys Ativos", "14 Tecnologias". A API do GitHub mostra 6 repositórios públicos, e o próprio `data.ts` diz "7 repositórios públicos" em outro lugar (contradição interna).
3. **Posicionamento exagerado.** Hero: "aplicações full-stack robustas, experiências 3D interativas e arquiteturas escaláveis… alta performance técnica". JSON-LD: "Desenvolvedor Full-Stack". Nível "Uso no dia a dia — utilizada diariamente em produção".
4. **Copiar e-mail mente em caso de falha.** O `catch` marca "COPIADO! ✓"; sem `navigator.clipboard` nada acontece e não há fallback.
5. **CV com "Baixado ✓" por temporizador** (1,4 s), sem relação com o download real.
6. **Currículo PDF com dados não confirmados**: "PAX Psiquiatria 05/2026 – Atual", ausência da experiência na Max citada pelo usuário, "Atualizado em 10/2026", link para `github.com/aleffelix15/nudem` (404).
7. **Domínio canônico sem deploy ativo** (404) usado em canonical, OG, JSON-LD, sitemap, robots e no PDF.

#### ALTA PRIORIDADE

8. Ticker descreve errado os projetos: "VERSO — LEITURA PROFUNDA" (é um e-commerce) e "DECODE — DESIGN GRÁFICO INTERATIVO".
9. DECODE: "Saída Rápida… protegendo a usuária" e "carregamento inferior a 800ms" — promessa de proteção e métrica sem medição.
10. Contador animado detecta `navigator.webdriver` e user-agents do Lighthouse/PageSpeed para se comportar diferente em auditorias — padrão de manipulação de métricas.
11. Preloader cobre a página ~1,8 s na primeira visita, atrasando acesso ao conteúdo e o LCP.
12. Links e referências não verificáveis na seção Tecnologias: BioStudy (repo 404), "Loja de Roupa & ConektaCell" (sem repo público), "42.5 KB em biomed/scratch/*.py", Supabase no VERSO.
13. `cv.sizeLabel` fixo no código ("4.8 KB") — fica desatualizado a cada regeneração do PDF.
14. Imagem OG, favicon, `theme-color` (#070A10) e `color-scheme: dark` pertencem à identidade escura anterior; 404 também.
15. Foto "ensaio conceitual" de estúdio (não é do autor) usada na seção Sobre ao lado do retrato real.
16. `RollText` coloca `aria-label` em `<span>` genérico com filhos `aria-hidden` — nome acessível dos links depende de comportamento não garantido pela especificação.
17. Drawer mobile usa `aria-hidden` contendo links focáveis (mitigado com `tabIndex`, mas frágil).
18. Rodapé exibe "21:00" fixo se `Intl` falhar (dado falso).
19. CSP `style-src 'self'` vs. `style={…}` do React — **a investigar no navegador real** (ver seção 5).
20. PDF servido sem HSTS/`X-Frame-Options` (regra de headers exclui o arquivo).

#### MELHORIA

21. Testes não verificam a experiência real (nenhum teste de navegador).
22. README descreve identidade escura e fontes antigas.
23. `analytics.ts` é um stub sem provedor — mantido (nenhum analytics adicionado).
24. Atualizações major disponíveis (React 19, Vite 8, TS 7) — **não aplicadas**: sem necessidade nem vulnerabilidade.

---

## 2. Correções realizadas

| # | Problema (§1.5) | Correção | Evidência |
|---|---|---|---|
| 1 | NUDEMO "Ver código" sem destino | Sem `repoUrl` o botão **não renderiza**; o cartão mostra "Código-fonte não publicado". Nenhum link fictício | E2E "Projetos…"; teste estático |
| 2 | Métricas inventadas | Contadores removidos. Restaram 3 fatos verificáveis, sem animação (3 demos públicas respondem 200; stack; cidade) | `src/data.ts` |
| 3 | Posicionamento exagerado | Reescrito: "Estudante de Engenharia de Software e desenvolvedor em formação…". Sem "full-stack", "escalável", "alta performance", "em produção". JSON-LD (`jobTitle`, `description`) corrigido | teste "Conteúdo não contém afirmações não comprovadas" |
| 4 | Copiar e-mail mentia | `src/clipboard.ts`: Clipboard API → fallback `execCommand` → mensagem de erro com o e-mail visível. Nunca diz "copiado" se falhou | E2E (3 cenários) |
| 5 | CV "Baixado ✓" por timer | `CvButton` busca o PDF, valida `application/pdf`, dispara o download e diz **"Download iniciado"** (o navegador não informa a conclusão); falha → erro + link "Visualizar" | E2E (download real e falha de rede) |
| 6 | PDF com dados não confirmados | **Não alterado** (regra). Registrado em `NEEDS_USER_INPUT.md` | — |
| 7 | Domínio 404 | **Não alterado**; registrado. Teste garante consistência entre arquivos | teste "Domínio canônico…" |
| 8 | Ticker com descrições erradas | Reescrito | `EditorialTickerBand.tsx` |
| 9 | DECODE: "protegendo a usuária", "<800ms" | Removidos; limitações explícitas (não garante proteção, não substitui atendimento; 190/180 **a confirmar**) | `src/data.ts` |
| 10 | Contador detectava Lighthouse/webdriver | Componente removido | — |
| 11 | Preloader de ~1,8 s | **Removido** (arquivado em `archive/legacy-src/`). Conteúdo imediato | — |
| 12 | Tecnologias não verificáveis | Lista reescrita com "onde foi usado"; Supabase removido do VERSO; itens sem repositório público marcados | `techIndexData` |
| 13 | Tamanho do PDF fixo | `vite.config.ts` lê o arquivo real no build (`__CV_SIZE_KB__`) | UI mostra "4,8 KB" calculado |
| 14 | Identidade/metadados escuros | Identidade ALEF em todas as seções, drawer, botões, 404, favicon, apple-touch e OG; `theme-color #F6F4F0`, `color-scheme light` | screenshots |
| 15 | Foto conceitual "studio" | Removida da seção Sobre (só retrato real) | — |
| 16–17 | ARIA do RollText/drawer | `RollText` expõe texto real + clone `aria-hidden`; drawer fechado usa `inert` | axe 0 violações; E2E |
| 18 | Relógio com "21:00" falso | Relógio removido | — |
| 19 | CSP × `style={}` | Nenhum atributo `style` no React (testado). Posição do cursor via CSSOM (`style.setProperty`), que a CSP não bloqueia | §5 |
| 20 | PDF sem HSTS/XFO | Regra global cobre o PDF (+ `Content-Type`, `Content-Disposition: inline`, `Cache-Control` próprios) | `vercel.json`; E2E |
| 21 | Testes só de strings | `test:e2e` (15), `test:a11y`, `audit:responsive` reescrito | §4 |
| 22 | README desatualizado | Atualizado | `README.md` |

**Bug encontrado pelo E2E (fora da lista inicial):** `backdrop-filter` no `.site-header` criava bloco de contenção para o drawer `position: fixed`, que ficava sem altura (links intocáveis). Corrigido movendo o desfoque para `::before`.

### Arquivos
- **Criados:** `docs/*`, `src/clipboard.ts`, `src/styles/{fonts,tokens,base,header,hero,chapters,projects,contact,motion}.css`, `scripts/{serve-dist,e2e,a11y,perf,screenshots,build-og,build-icons}.mjs`, `scripts/lib/browser.mjs`, `scripts/og/*`, `public/fonts/*` (Instrument Serif, Manrope, IBM Plex Mono + `licenses/`).
- **Reescritos:** `src/{data.ts,App.tsx,motion.ts,styles.css}`, todos os componentes, `index.html`, `public/{404.html,404.css,favicon.*,apple-touch-icon.png,og-image.png,sitemap.xml}`, `vercel.json`, `vite.config.ts`, `scripts/{responsive-audit,test-project}.mjs`, `.github/workflows/ci.yml`, `package.json`, `README.md`.
- **Arquivados em `archive/`:** fontes antigas, OG escura v1, `Preloader.tsx`, CSS antigo.
- **Removido sem cópia:** `src/icons.tsx` (ícones de marcas, GitHub e LinkedIn). O projeto não é um repositório Git, então não há como recuperá-lo; a nova interface usa texto.
- **Intocados:** `public/curriculo-alef-felix.pdf`, `scripts/generate-cv.py`, `public/images/*`, `public/screens/*`, `.github/dependabot.yml`.

## 3. Funcionalidades verificadas (E2E em Chrome real)
Home sem erros de console/rede · imagens e fontes locais · navegação e seção ativa · menu mobile (foco, trap, Esc) · links de demo/código · alternar capturas · detalhes expansíveis · filtros de tecnologias · copiar e-mail (3 cenários) · mailto/WhatsApp/GitHub/LinkedIn (`href`) · download do PDF · erro de download · teclado, skip-link e foco visível · cursor nativo preservado e reduced-motion · 320 px · 404 · cabeçalhos.
**Não testado:** abrir WhatsApp/LinkedIn de fato (só o `href`); Safari/Firefox; dispositivos físicos.

## 4. Resultado dos testes
| Suíte | Resultado |
|---|---|
| `npm test` | 14/14 |
| `npm run build` | OK |
| `npm run test:e2e` | 15/15 |
| `npm run test:a11y` | 0 violações (desktop, mobile, menu aberto) |
| `npm run audit:responsive` | 14/14 |
| `npm audit` / `--omit=dev` | 0 / 0 |

## 5. Segurança e CSP
- Política **mantida estrita**: `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests`. Sem `unsafe-eval`, sem `unsafe-inline`, sem curingas.
- Causa-raiz tratada: não há mais `style={…}` (testado). As variáveis do cursor são escritas pelo CSSOM, permitido por `style-src 'self'`. No Chrome real: `securitypolicyviolation` = 0 em todos os cenários.
- Cabeçalhos aplicados por um servidor local que lê o `vercel.json` (`scripts/serve-dist.mjs`) e conferidos na resposta: CSP, HSTS, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy, COOP/CORP, Cache-Control (HTML revalida; `/assets` imutável). O PDF agora também os recebe.
- **Limite honesto:** valida a *configuração*, não a Vercel. Os cabeçalhos finais só podem ser confirmados após o deploy (ver checklist). HSTS e `upgrade-insecure-requests` não têm efeito em `http://localhost`.
- Dependências: 0 vulnerabilidades. Novas devDependencies, versões fixas: `playwright-core@1.65.2` (usa o Chrome instalado, não baixa navegador), `axe-core` (acessibilidade), `@fontsource*@5.3.0` (origem dos woff2 copiados; licença OFL). Nenhuma atualização major aplicada (React 19, Vite 8, TS 7 não são necessárias).

## 6. Auditoria visual
Capturas em `docs/screenshots/` (desktop 1440 e mobile 390: home, projetos, sobre, tecnologias, contato, menu, 404) e `docs/screenshots/responsive/` (14 viewports).
- Tipografia: Instrument Serif nos títulos, Manrope na interface, IBM Plex Mono nos metadados, todas locais.
- Paleta: neutros dominantes; preto no botão primário e na seção de contato; lavanda só em acentos (ponto, itálico, marcadores).
- Composição híbrida: título dominante, retrato real P&B, cartões flutuantes, linhas finas, grid assimétrico.
- Ajustes feitos após a revisão: sobreposição na imagem OG, espaçamento do título do Contato, drawer mobile.
- **Não coberto:** a Taste Skill (`design-taste-frontend`) não está instalada e não a instalei; a revisão estética é minha, sem ferramenta externa. Nem todas as capturas de seção foram inspecionadas uma a uma (vi home, projetos, tecnologias e contato em desktop; home, projetos e menu em mobile).

## 7. Auditoria responsiva
`docs/responsive-report.json`: 320, 360, 375, 390, 414, 768, 820, 1024, 1180, 1280, 1440, 1920 e paisagens 667×375 e 844×390 — **sem overflow horizontal, imagem quebrada, erro de console ou violação de CSP**; alvos de toque ≥ 44 px em ≤ 1024 px. A página mobile é longa (~10–11 mil px) porque projetos e tecnologias empilham; listado como melhoria.

## 8. Performance (Chrome headless nesta máquina — não é dispositivo real)
| Perfil | LCP | CLS | TBT≈ | pior evento | Transferido |
|---|---|---|---|---|---|
| Desktop 1440, sem throttling | 0,58 s | 0,004 | 147 ms | 40 ms | 372 kB |
| Mobile 390 emulado, CPU 4× + 1,6 Mbps/150 ms | **3,62 s** | 0,000 | 346 ms | 184 ms | 290 kB |

Antes: JS 90 + 142 kB e CSS 83 kB; agora JS 39 + 142 kB e CSS 25 kB, sem preloader.
O perfil móvel é severo (próximo do "Slow 4G" do Lighthouse) e **excede 2,5 s de LCP**. O elemento de LCP é o parágrafo de apresentação: a aplicação renderiza no cliente, então o texto só aparece depois do JS. Já aplicado: preload do retrato e das fontes Serif/Manrope. Opção não feita: pré-renderizar o hero em HTML estático. INP e CLS dentro das metas. **Meça na URL real com PageSpeed Insights antes de divulgar.**

## 9. Pendências do usuário
Ver `docs/NEEDS_USER_INPUT.md`.

## 10. Riscos remanescentes
1. Domínio oficial sem deploy: todos os metadados apontam para um endereço que hoje dá 404.
2. O PDF com dados não confirmados (inclui link 404 do NUDEMO) é baixável pelo site.
3. LCP móvel sob throttling severo acima de 2,5 s (renderização no cliente).
4. Cabeçalhos na Vercel não verificados (sem deploy, por regra).
5. Testado só em Chromium; sem Safari/Firefox nem dispositivos reais.
6. Canais de ajuda do DECODE não verificados em fonte oficial.
7. Projeto sem Git: não há histórico para reverter; `archive/` guarda o que foi substituído, exceto `icons.tsx`.

## 11. Classificação
- **BLOQUEADOR:** domínio oficial · currículo · conferência dos canais de ajuda do DECODE (tema sensível).
- **ALTA PRIORIDADE:** repositório do NUDEMO · tecnologias de projetos privados · URL do VERSO · medir LCP real e decidir sobre pré-renderização · validar cabeçalhos após o deploy.
- **MELHORIA:** pré-renderizar o hero · encurtar a página mobile · testar Safari/Firefox · apagar `studio-desk*` · redistribuir o layout do PDF.

## 12. Recomendação final
**Código: pronto como candidato.** Identidade aplicada, links verificados, sem métricas inventadas, CSP estrita validada em navegador, testes e auditorias verdes.
**Lançamento e divulgação: aguardar** a decisão do domínio e a confirmação dos dados do currículo — as pendências que bloqueiam e dependem do Álef. Nada foi publicado, commitado ou enviado.
