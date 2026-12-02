# Checklist de lançamento — ALEF

Marque somente com evidência. `[x]` = verificado nesta sessão (comando/arquivo citado) · `[ ]` = pendente.

## Antes do deploy (depende do Álef — ver `NEEDS_USER_INPUT.md`)
- [ ] Endereço oficial confirmado e idêntico em `src/data.ts`, `index.html`, `sitemap.xml`, `robots.txt`, `scripts/generate-cv.py`
- [ ] Currículo: dados confirmados, PDF regenerado, `cv.updatedAt` atualizado
- [ ] NUDEMO: repositório público confirmado (ou manter "Código-fonte não publicado")
- [ ] DECODE: canais de ajuda conferidos em fonte oficial
- [ ] Seção Tecnologias: projetos privados confirmados ou removidos
- [ ] LinkedIn aberto manualmente

## Verificado localmente
- [x] `npm ci` — instalação limpa
- [x] `npm test` — 14/14 (cabeçalhos, XSS sinks, `rel=noopener`, segredos, CSP sem `unsafe-inline` em estilos, nenhum `style={}`, termos não comprovados, domínio coerente, data do PDF)
- [x] `npm run build` — TypeScript + Vite sem erros (CSS 25 kB, JS 39 kB + vendor 142 kB)
- [x] `npm run test:e2e` — 15/15 em Chrome real, servindo `dist/` com os cabeçalhos do `vercel.json`
- [x] `npm run test:a11y` — axe-core WCAG 2.2 AA: 0 violações (desktop, mobile, menu aberto)
- [x] `npm run audit:responsive` — 14/14 viewports (320→1920 + 2 paisagens): sem overflow, imagens quebradas, erros de console ou violações de CSP; 0 alvos de toque < 44 px
- [x] `npm audit` e `npm audit --omit=dev` — 0 vulnerabilidades
- [x] CSP validada em navegador real: sem violações com a política estrita (`style-src 'self'`)
- [x] Copiar e-mail: sucesso, fallback e falha honesta (E2E)
- [x] Download do PDF com nome correto e `%PDF-` válido; erro de rede não anuncia download (E2E)
- [x] Menu mobile: foco, focus trap, Esc, navegação (E2E)
- [x] Página 404 retorna HTTP 404 com a identidade ALEF (E2E)
- [x] Screenshots em `docs/screenshots/`

## Depois do deploy (não executado — nenhum deploy foi feito)
- [ ] `curl -I <url>` confirma CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, COOP/CORP no HTML **e** no PDF
- [ ] Console do navegador sem violações de CSP na URL real
- [ ] `/robots.txt`, `/sitemap.xml`, `/og-image.png`, `/curriculo-alef-felix.pdf` respondem 200 com o `Content-Type` correto
- [ ] Pré-visualização do link (WhatsApp/LinkedIn/Slack) mostra a nova imagem OG (use o debugger de cada rede para limpar o cache)
- [ ] Lighthouse/PageSpeed Insights na URL real (mobile e desktop)
- [ ] Teste em celular físico (iOS Safari e Android Chrome)
- [ ] Registrar o sitemap no Google Search Console (opcional)
