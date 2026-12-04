# ALEF — Digital by perspective.

Portfólio de **Álef Felix Teixeira**, estudante de Engenharia de Software e desenvolvedor em formação.
Direção: Editorial Minimalism + Contemporary Fashion + Digital Design.

## Stack
React 18 · TypeScript 5 · Vite 6 · CSS próprio · site estático na Vercel. Node ≥ 20.
Fontes locais (SIL OFL; licenças em `public/fonts/licenses/`): Instrument Serif, Manrope, IBM Plex Mono.
Paleta: Warm Ivory `#F6F4F0` · Ink Black `#171717` · Pure White `#FFFFFF` · Soft Stone `#DCD9D2` · Muted Lavender `#AAA3BD` · Warm Gray `#77736D`.

## Comandos
```bash
npm ci                    # instala (lockfile)
npm run dev               # desenvolvimento
npm run build             # tsc + vite build + pré-renderização do HTML (scripts/prerender.mjs)
npm test                  # testes estáticos (segurança, integridade, consistência de conteúdo)
npm run test:e2e          # Chrome real sobre dist/ com os cabeçalhos do vercel.json
npm run test:a11y         # axe-core WCAG 2.2 AA
npm run audit:responsive  # 15 viewports -> docs/responsive-report.json
npm run perf              # LCP/CLS/TBT (headless, indicativo)
npm run screenshots       # docs/screenshots/
npm run build:og          # gera public/og-image.png (scripts/og/og.html)
npm run build:icons       # gera favicon e apple-touch-icon
```
Os testes de navegador usam `playwright-core` com o Chrome/Edge instalado (defina `CHROME_PATH` se necessário) e exigem `npm run build` antes.

## Regras de conteúdo
`src/data.ts` não pode afirmar experiência, métrica, cliente ou proficiência sem fonte. O link de código de um projeto só aparece se `repoUrl` existir. `npm test` barra termos como "full-stack" e "escalável".

## Currículo
`scripts/generate-cv.py` (requer `pip install reportlab`) gera `public/curriculo-alef-felix.pdf`. O tamanho exibido no site é lido do arquivo no build. Ao regenerar, atualize `cv.updatedAt` em `src/data.ts` e a data impressa no gerador (o teste confere).

## Segurança
CSP estrita (sem `unsafe-inline`/`unsafe-eval`), HSTS, X-Frame-Options, nosniff, Referrer/Permissions-Policy e COOP/CORP em `vercel.json`. Estilos dinâmicos usam CSSOM, nunca atributos `style`.

## Pré-renderização
O `build` gera o HTML da página no servidor (`src/entry-server.tsx`) e o injeta em `dist/index.html`; no navegador, `main.tsx` usa `hydrateRoot`. O conteúdo aparece antes do JavaScript (melhor LCP) e fica legível sem JS. Componentes não podem ler `window`/`document` durante a renderização — apenas em efeitos e handlers.

## Documentação de lançamento
`AUDITORIA-PORTFOLIO-ALEF.md` · `docs/PRE_LAUNCH_AUDIT.md` · `docs/NEEDS_USER_INPUT.md` · `docs/RELEASE_CHECKLIST.md`

UNLICENSED — Todos os direitos reservados.
