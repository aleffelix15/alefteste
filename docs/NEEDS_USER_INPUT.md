# Pendências que dependem do Álef

Nada abaixo foi "corrigido por suposição". Onde o dado não pôde ser comprovado, o site foi ajustado para **não afirmar** nada (ou o item foi ocultado), e o assunto ficou registrado aqui.

Legenda: **BLOQUEADOR** impede divulgar · **ALTA** resolver antes de divulgar · **MELHORIA** pode esperar.

## BLOQUEADORES

### 1. Endereço oficial do site — RESOLVIDO (02/12/2026)
- Confirmado pelo Álef: **`https://alefteste.vercel.app`**. Aplicado em `src/data.ts`, `index.html` (canonical, OG, JSON-LD), `sitemap.xml`, `robots.txt` e `scripts/generate-cv.py`. O antigo `portfolio-alef-felix.vercel.app` retornava 404.
- **Resta:** o PDF atual ainda imprime o endereço antigo no rodapé; só será corrigido quando o currículo for regenerado (item 2). Hoje `alefteste.vercel.app` ainda serve a versão antiga do portfólio até o novo deploy.

### 2. Currículo (PDF) — dados não confirmados
O PDF **não foi regenerado** e continua com o conteúdo antigo. Confirme:
- **PAX Psiquiatria** — "Jovem Aprendiz, 05/2026 – Atual": ainda é seu emprego atual? Datas corretas?
- **Max** — a experiência que você mencionou antes **não está** no PDF. Cargo, período e atividades?
- **Data de atualização** — o PDF diz "Atualizado em 10/2026" (hoje é 12/2026). `cv.updatedAt` na interface foi mantido igual ao PDF para não mentir; ao regenerar, atualize os dois (o teste acusa divergência).
- **Link `github.com/aleffelix15/nudem`** no PDF devolve 404 (ver item 3).
- **Projeto Verso no PDF**: "Checkout Seguro", "Auditoria de segurança documentada" e "cobertura de testes automatizados" — confirme que o repositório comprova (há Vitest, mas não revisei a auditoria).
- **Competências sem comprovação no GitHub**: Excel avançado, Firebase, ESLint (ESLint existe no Verso), Java (básico), RBAC, PostgreSQL. Manter, ajustar ou remover?
- **Foco do currículo**: o PDF se posiciona para suporte/help desk; o portfólio, para desenvolvimento. É intencional?
- **Formação**: "UNIALFA, cursando (desde 2026)" correto?
- Após confirmar: atualizar `scripts/generate-cv.py` (requer `pip install reportlab`), gerar, validar visualmente e ajustar `cv.updatedAt`. Há ~35% da página A4 vazia — redistribuir o conteúdo na mesma ocasião.

## ALTA PRIORIDADE

### 3. NUDEMO — repositório
`https://github.com/aleffelix15/nudem` retorna **404** (privado ou inexistente). O botão "Ver código" foi **ocultado** e o cartão mostra "Código-fonte não publicado". Se o repositório for tornado público (ou o endereço correto for outro), preencha `repoUrl` em `src/data.ts` — o botão volta sozinho.

### 4. DECODE — canais de ajuda e Saída Rápida
- Eu **não revisei** o conteúdo da tela de ajuda do DECODE nem validei seus links em fontes oficiais (a consulta ao repositório foi interrompida).
- No portfólio adicionei, na seção de limitações, **"190 (emergência)" e "Ligue 180 (Central de Atendimento à Mulher)"**. São números públicos conhecidos, mas **confirme em fonte oficial (gov.br)** e confirme que o DECODE exibe informação consistente e atual.
- O texto agora diz que a Saída Rápida **não garante proteção** e que o conteúdo **não substitui atendimento**. Confirme que descreve bem o comportamento real do botão.

### 5. Repositórios citados na seção Tecnologias que não são públicos
Entradas **Next.js** e **Supabase** estão marcadas como "projeto pessoal sem repositório público" (Loja de Roupa, ConektaCell, BioStudy/`biomed`: `github.com/aleffelix15/biomed` retorna 404 e a API lista só 6 repositórios públicos: alef.dev, Aleffelix15, alefteste, decode, linkeindprofile, verso). Confirme que são projetos seus e que Next.js/Supabase/Python devem ficar, ou remova-os. O VERSO **não** usa Supabase (o `package.json` não o inclui) — a menção foi removida.

### 6b. VERSO — 3D removido (04/12/2026)
O deploy de produção do VERSO de 04/12/2026 (commit `aad0ddb`, "Remove 3D viewer, models and three.js dependencies") removeu o Three.js. O portfólio foi atualizado (stack, recursos e tecnologias). Confirme se a remoção é definitiva.

### 6. VERSO — endereço da demonstração
O portfólio usa `verso-five-psi.vercel.app` (200). O campo "homepage" do repositório diz `verso-puce.vercel.app` (404). Confirme qual é o correto e atualize o campo do GitHub.

### 7. Status de disponibilidade
"Disponível para oportunidades" é exibido no hero. Confirme (`links.disponivel`/`heroData.statusBadge`).

### 8. Telefone / WhatsApp
O número não aparece mais como texto, mas continua no link `wa.me` (e no PDF). Confirme que quer o WhatsApp público.

## MELHORIA

9. **LinkedIn** — não foi possível validar automaticamente (LinkedIn bloqueia robôs, HTTP 999). Abra o link manualmente.
10. **Foto "studio-desk"** — RESOLVIDO (04/12/2026): os arquivos não usados foram movidos para `archive/legacy-images/` (não são mais publicados).
11. **Autorização de uso da foto** — o retrato real (selfie) é usado no hero, na seção Sobre e na imagem OG. Confirme que é a imagem que quer divulgar.
12. **Analytics** — nenhum foi adicionado. `src/analytics.ts` é um stub inofensivo (só chama `window.plausible`/`va` se existirem).
13. **Deploy e validação dos cabeçalhos na Vercel** — por regra, nada foi publicado. Depois do deploy, rode o checklist em `docs/RELEASE_CHECKLIST.md`.
