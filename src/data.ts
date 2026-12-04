/**
 * Dados canônicos do portfólio ALEF.
 *
 * Regra de integridade: nada aqui pode afirmar experiência, métrica, cliente,
 * resultado ou proficiência sem fonte verificável. Itens que ainda dependem de
 * confirmação do Álef estão listados em docs/NEEDS_USER_INPUT.md.
 */

export const site = {
  /** Endereço oficial (confirmado pelo Álef em 02/12/2026). */
  url: "https://alefteste.vercel.app",
  brand: "ALEF",
  signature: "Digital by perspective.",
};

export const links = {
  siteUrl: site.url,
  github: "https://github.com/aleffelix15",
  linkedin: "https://www.linkedin.com/in/alef-felix-teixeira-a5030b236/",
  email: "aleffelix81@gmail.com",
  whatsapp:
    "https://wa.me/5562985163672?text=Ol%C3%A1%20%C3%81lef%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar!",
  /** Status de disponibilidade — PENDENTE de confirmação. */
  disponivel: true,
};

export const cv = {
  url: "/curriculo-alef-felix.pdf",
  fileName: "Curriculo-Alef-Felix.pdf",
  available: true,
  /** Deve coincidir com o rodapé do PDF gerado por scripts/generate-cv.py (verificado em npm test). */
  updatedAt: "10/2026",
  /** Calculado no build a partir do arquivo real em public/ (vite.config.ts). */
  sizeLabel: `${__CV_SIZE_KB__} KB · PDF`,
};

type ProjectScreen = {
  id: string;
  label: string;
  base: string;
  /** Algumas capturas só existem na largura 1200 px. */
  hasSmall: boolean;
  alt: string;
  caption: string;
};

type ProjectCaseStudy = {
  problem: string;
  solution: string;
  technicalDecisions: string[];
};

export type ProjectStory = {
  id: string;
  number: string;
  name: string;
  kind: string;
  tagline: string;
  summary: string;
  stack: string[];
  liveUrl: string;
  liveDomainLabel: string;
  /** Só preencher com um repositório público confirmado. Sem URL, a ação "Ver código" não é exibida. */
  repoUrl?: string;
  repoLabel?: string;
  repoNote?: string;
  screens: ProjectScreen[];
  verifiedFeatures: string[];
  honestLimitations: string[];
  caseStudy: ProjectCaseStudy;
};

export const heroData = {
  kicker: "Portfólio · 2026",
  statusBadge: "Disponível para oportunidades",
  headline: "Building ideas into digital experiences.",
  presentation:
    "Estudante de Engenharia de Software e desenvolvedor em formação, explorando tecnologia, design e soluções digitais.",
  ctaPrimary: "Ver projetos",
  ctaSecondary: "Baixar currículo",
  /**
   * Fatos verificáveis (sem contadores animados nem números sem fonte).
   * "3 projetos com demo pública": verso-five-psi, decode-ochre e nudem respondem 200 (02/12/2026).
   */
  facts: [
    { value: "03", label: "Projetos com demonstração pública" },
    { value: "React · TS", label: "Base dos projetos recentes" },
    { value: "GO · BR", label: "Senador Canedo, Goiás" },
  ],
  portraitImage: {
    base: "/images/alef-portrait-bw",
    base640: "/images/alef-portrait-bw-640",
    alt: "Retrato em preto e branco de Álef Felix Teixeira, de óculos e camiseta, ao ar livre.",
    caption: "Álef Felix Teixeira",
  },
};

export const projectsIntro = {
  number: "02",
  label: "Projetos",
  headline: "Ideias que viram experiências.",
  description:
    "Três projetos autorais e demonstrativos: um e-commerce conceitual, uma narrativa educativa sobre violência contra a mulher e um conceito de landing page 3D. Cada um traz o que foi feito, como foi feito e o que ainda não faz.",
  allProjectsLabel: "Repositórios públicos no GitHub",
};

export const projects: ProjectStory[] = [
  {
    id: "verso",
    number: "01",
    name: "VERSO",
    kind: "E-commerce demonstrativo",
    tagline: "Loja conceitual de streetwear com catálogo, sacola e checkout de demonstração.",
    summary:
      "Loja digital autoral de streetwear com catálogo interativo, coleções (drops), favoritos salvos no navegador, sacola persistente e cálculo de frete executado no servidor.",
    stack: ["React 19", "TypeScript", "TanStack Start", "Vite 8", "Tailwind CSS 4", "Framer Motion", "Zod", "Vitest", "Vercel"],
    liveUrl: "https://verso-five-psi.vercel.app/",
    liveDomainLabel: "verso-five-psi.vercel.app",
    repoUrl: "https://github.com/aleffelix15/verso",
    repoLabel: "github.com/aleffelix15/verso",
    screens: [
      {
        id: "verso-home",
        label: "Capa",
        base: "/screens/verso",
        hasSmall: true,
        alt: "Captura da página inicial do e-commerce demonstrativo VERSO.",
        caption: "Captura real · página inicial",
      },
    ],
    verifiedFeatures: [
      "Rotas de loja, ficha de produto, drops, sobre, contato, privacidade, termos e trocas.",
      "Sacola com cálculo de frete em server function, em centavos inteiros.",
      "Favoritos persistidos em localStorage, sem criação de conta.",
      "Estrutura de checkout e rota de webhook com o SDK do Mercado Pago e validação com Zod.",
      "Testes das regras de negócio com Vitest.",
    ],
    honestLimitations: [
      "Projeto demonstrativo: o catálogo usa dados de exemplo.",
      "O checkout não processa cobranças reais.",
    ],
    caseStudy: {
      problem:
        "Construir uma loja com catálogo rico em imagens e animações sem que a navegação fique pesada nem que regras de preço dependam do navegador.",
      solution:
        "Renderização no servidor com TanStack Start, cálculo de frete em server functions e validação de dados com Zod antes do checkout.",
      technicalDecisions: [
        "Server functions do TanStack Start para compartilhar tipos entre cliente e servidor.",
        "Tailwind CSS 4 para estilização utilitária consistente.",
        "O visualizador 3D (Three.js) foi removido em 12/2026; a versão publicada não usa cenas 3D.",
        "Vitest para testes das regras de negócio.",
      ],
    },
  },
  {
    id: "decode",
    number: "02",
    name: "DECODE",
    kind: "Experiência educativa · Agosto Lilás",
    tagline: "Narrativa interativa de conscientização sobre violência contra a mulher.",
    summary:
      "Aplicação educativa estruturada em capítulos e casos fictícios, com módulos de triagem, linha do tempo, cartas de insights e uma tela de canais de ajuda.",
    stack: ["React 18", "JavaScript", "Vite 5", "Tailwind CSS 3", "Lucide React", "Vercel"],
    liveUrl: "https://decode-ochre.vercel.app/",
    liveDomainLabel: "decode-ochre.vercel.app",
    repoUrl: "https://github.com/aleffelix15/decode",
    repoLabel: "github.com/aleffelix15/decode",
    screens: [
      {
        id: "decode-cover",
        label: "Abertura",
        base: "/screens/decode",
        hasSmall: true,
        alt: "Captura da tela de abertura do projeto DECODE.",
        caption: "Captura real 01/02 · abertura",
      },
      {
        id: "decode-dashboard",
        label: "Painel",
        base: "/screens/decode-dashboard",
        hasSmall: false,
        alt: "Captura do painel do DECODE com os casos fictícios e os módulos de triagem.",
        caption: "Captura real 02/02 · painel de capítulos",
      },
    ],
    verifiedFeatures: [
      "Narrativa em capítulos com dois casos fictícios.",
      "Módulos: Triagem Rápida, Linha do Tempo, O Algoritmo, Arquivos Ocultos e Firewall.",
      "Cartas de insights desbloqueáveis e visualização de dados.",
      "Botão de Saída Rápida, que substitui a página atual pelo Google para reduzir a exposição visual.",
    ],
    honestLimitations: [
      "Conteúdo educativo: não substitui atendimento profissional, jurídico ou de emergência.",
      "A Saída Rápida não garante proteção nem apaga o histórico do navegador.",
      "Em perigo imediato, ligue 190. Central de Atendimento à Mulher: Ligue 180 (gratuito, 24 horas — gov.br/mulheres, conferido em 04/12/2026).",
      "Aplicação 100% no navegador: o progresso fica na sessão local, sem banco de dados.",
    ],
    caseStudy: {
      problem:
        "Materiais de conscientização costumam ser de leitura passiva e pouco ajudam a reconhecer sinais de abuso em situações concretas.",
      solution:
        "Capítulos narrativos em que a pessoa analisa situações fictícias, identifica padrões de comportamento abusivo e chega a orientações e canais de apoio.",
      technicalDecisions: [
        "Aplicação totalmente client-side, sem coleta de dados nem servidor próprio.",
        "Saída Rápida sempre visível, como recurso de redução de exposição — não como garantia de segurança.",
        "Vite 5 e poucas dependências para manter o carregamento leve.",
      ],
    },
  },
  {
    id: "nudemo",
    number: "03",
    name: "NUDEMO",
    kind: "Conceito de redesign · landing page 3D",
    tagline: "Conceito independente de landing page com cartão 3D: conta, cartão e Pix num só app.",
    summary:
      "Estudo independente de redesign inspirado em um banco digital, com cartão 3D em tempo real, mockup de app desenhado em código e atenção a acessibilidade e carregamento.",
    stack: ["React 18", "Vite 5", "Three.js", "React Three Fiber", "Framer Motion", "JavaScript", "CSS", "Vercel"],
    liveUrl: "https://nudem.vercel.app/",
    liveDomainLabel: "nudem.vercel.app",
    repoNote: "Código-fonte não publicado",
    screens: [
      {
        id: "nudemo-hero",
        label: "Hero 3D",
        base: "/screens/nudemo-hero",
        hasSmall: true,
        alt: "Captura da página inicial do NUDEMO com o cartão 3D em destaque.",
        caption: "Captura real 01/02 · hero",
      },
      {
        id: "nudemo-app",
        label: "App",
        base: "/screens/nudemo-app",
        hasSmall: true,
        alt: "Captura da seção do aplicativo no NUDEMO, com o mockup de celular.",
        caption: "Captura real 02/02 · mockup do app",
      },
    ],
    verifiedFeatures: [
      "Cartão 3D com React Three Fiber, rotação guiada por scroll e inclinação pelo cursor.",
      "Fallback para cartão 2D quando não há WebGL ou a cena falha.",
      "Respeito a prefers-reduced-motion e qualidade gráfica adaptada ao dispositivo.",
      "Cena 3D carregada sob demanda, em chunks separados.",
      "Mockup de celular desenhado em JSX, com abas, ocultar saldo e cópia de chave Pix simulada.",
    ],
    honestLimitations: [
      "Conceito independente, sem vínculo com o Nubank; todos os dados são fictícios.",
      "Nenhuma conta é aberta e nenhum dado é coletado.",
      "A interface do app no mockup é recriada em código, não é captura do app real.",
      "Sem backend, banco de dados ou testes automatizados.",
    ],
    caseStudy: {
      problem: "Cenas 3D costumam pesar o carregamento e quebrar em dispositivos sem WebGL ou com pouca capacidade.",
      solution: "Cena 3D carregada sob demanda, com fallback 2D, qualidade adaptativa e respeito a prefers-reduced-motion.",
      technicalDecisions: [
        "manualChunks separando Three.js e React Three Fiber do bundle principal.",
        "Error boundary e detecção de WebGL para trocar para o cartão 2D sem tela em branco.",
        "Nível de qualidade definido por largura, tipo de ponteiro e núcleos de CPU.",
      ],
    },
  },
];

export const aboutData = {
  number: "03",
  label: "Sobre",
  headline: "Engenharia, clareza e atenção aos detalhes.",
  paragraphs: [
    "Sou estudante de Engenharia de Software e desenvolvedor em formação. Gosto de transformar ideias em interfaces claras, acessíveis e bem acabadas.",
    "Meus projetos são o meu laboratório: cada um é uma oportunidade de praticar arquitetura de componentes, organização de código e cuidado com a experiência de quem usa.",
    "Valorizo documentação honesta — registrar o que foi feito, o que ainda falta e o que aprendi no caminho.",
  ],
  education: {
    label: "Formação",
    value: "Bacharelado em Engenharia de Software · UNIALFA",
    detail: "Em andamento",
  },
  portrait: {
    base: "/images/alef-portrait-bw",
    base640: "/images/alef-portrait-bw-640",
    alt: "Retrato em preto e branco de Álef Felix Teixeira.",
    caption: "Retrato · Álef Felix Teixeira",
  },
  processSteps: [
    { number: "01", title: "Entender", description: "O problema real, o contexto de uso e as pessoas envolvidas." },
    { number: "02", title: "Planejar", description: "Componentes, rotas, dados e hierarquia visual antes do código." },
    { number: "03", title: "Desenvolver", description: "HTML semântico, responsividade e código legível." },
    { number: "04", title: "Testar", description: "Fluxos, estados de interface, contraste e navegação por teclado." },
    { number: "05", title: "Documentar", description: "O que foi feito, as limitações atuais e os próximos passos." },
  ],
};

export type TechCategory = "frontend" | "backend" | "engineering";
export type TechTier = "frequent" | "projects";

type TechItem = {
  name: string;
  category: TechCategory;
  tier: TechTier;
  role: string;
  /** Onde a tecnologia aparece. Projetos sem repositório público estão marcados em NEEDS_USER_INPUT. */
  usedIn: string;
};

export const techTiers: { id: "ALL" | TechTier; label: string }[] = [
  { id: "frequent", label: "Uso frequente" },
  { id: "projects", label: "Já usei em projetos" },
  { id: "ALL", label: "Todas" },
];

export const techCategories: { id: TechCategory; number: string; title: string; description: string }[] = [
  {
    id: "frontend",
    number: "01",
    title: "Frontend & Interfaces",
    description: "Interfaces reativas, componentização, estilização e gráficos 3D.",
  },
  {
    id: "backend",
    number: "02",
    title: "Dados & Serviços",
    description: "Contato inicial com banco de dados, autenticação e automação.",
  },
  {
    id: "engineering",
    number: "03",
    title: "Ferramentas & Deploy",
    description: "Versionamento, repositórios e publicação dos projetos.",
  },
];

export const techChapterData = {
  number: "04",
  label: "Tecnologias",
  headline: "Ferramentas que eu utilizo.",
  subtitle:
    "Tecnologias presentes nos meus projetos. A lista mostra onde cada uma foi usada — não é uma declaração de domínio completo.",
  repos: [
    { name: "VERSO", url: "https://github.com/aleffelix15/verso", focus: "React 19, TypeScript, TanStack Start, Tailwind CSS 4, Zod, Vitest" },
    { name: "DECODE", url: "https://github.com/aleffelix15/decode", focus: "React 18, JavaScript, Vite 5, Tailwind CSS 3" },
    { name: "alef.dev", url: "https://github.com/aleffelix15/alef.dev", focus: "React 18, TypeScript, Vite, Tailwind CSS 3, Framer Motion" },
    { name: "NUDEMO (demo)", url: "https://nudem.vercel.app/", focus: "React 18, Vite 5, Three.js, React Three Fiber — código-fonte não publicado" },
  ],
};

export const techIndexData: TechItem[] = [
  { name: "React", category: "frontend", tier: "frequent", role: "Interfaces & componentes", usedIn: "VERSO · DECODE · NUDEMO · alef.dev" },
  { name: "TypeScript", category: "frontend", tier: "frequent", role: "Tipagem & contratos", usedIn: "VERSO · alef.dev · este portfólio" },
  { name: "JavaScript", category: "frontend", tier: "frequent", role: "Lógica de interface", usedIn: "DECODE · NUDEMO" },
  { name: "HTML", category: "frontend", tier: "frequent", role: "Semântica & acessibilidade", usedIn: "Todos os projetos" },
  { name: "CSS", category: "frontend", tier: "frequent", role: "Layout, tokens & animação", usedIn: "NUDEMO · este portfólio" },
  { name: "Tailwind CSS", category: "frontend", tier: "frequent", role: "Estilização utilitária", usedIn: "VERSO · DECODE · alef.dev" },
  { name: "Vite", category: "frontend", tier: "frequent", role: "Build & servidor de desenvolvimento", usedIn: "VERSO · DECODE · NUDEMO · alef.dev" },
  { name: "Three.js", category: "frontend", tier: "projects", role: "Renderização 3D (WebGL)", usedIn: "NUDEMO" },
  { name: "Next.js", category: "frontend", tier: "projects", role: "Framework React", usedIn: "Projetos pessoais sem repositório público" },
  { name: "Supabase", category: "backend", tier: "projects", role: "Postgres, autenticação & RLS", usedIn: "Projeto pessoal sem repositório público" },
  { name: "Python", category: "backend", tier: "projects", role: "Scripts de automação", usedIn: "Gerador do currículo deste portfólio" },
  { name: "Git", category: "engineering", tier: "frequent", role: "Controle de versão", usedIn: "Todos os projetos" },
  { name: "GitHub", category: "engineering", tier: "frequent", role: "Repositórios", usedIn: "github.com/aleffelix15" },
  { name: "Vercel", category: "engineering", tier: "frequent", role: "Deploy", usedIn: "VERSO · DECODE · NUDEMO" },
];

export const contactData = {
  number: "05",
  label: "Contato",
  headline: "Vamos conversar?",
  text: "Para oportunidades profissionais, projetos ou uma conversa sobre desenvolvimento, escolha o canal que preferir.",
};

export const footerData = {
  author: "Álef Felix Teixeira",
  role: "Estudante de Engenharia de Software",
  /** Ano usado no HTML pré-renderizado; o Footer o atualiza no navegador. */
  buildYear: new Date().getFullYear(),
};
