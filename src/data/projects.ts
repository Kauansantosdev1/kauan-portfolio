export type ProjectKind = "Projeto conceito" | "Demonstração" | "Estudo de interface";

export type Project = {
  id: string;
  title: string;
  category: string;
  /** Deixa claro que NÃO é trabalho de cliente. */
  kind: ProjectKind;
  description: string;
  tags: string[];
  /** Pontos de foco do projeto (aparecem em "Detalhes"). */
  focus: string[];
  /** Imagem de capa (1600×1000), em public/projetos. */
  image: string;
  /** Link do projeto no ar (opcional). Se existir, "Ver projeto" abre esse link em nova aba. */
  url?: string;
  /** Link do repositório no GitHub (opcional). */
  repo?: string;
};

/**
 * Os três projetos abaixo são conceitos e demonstrações. Nenhum é trabalho de cliente.
 * Cada um é um site navegável deste próprio repositório: src/demos/ (código) e projetos/ (páginas).
 */
export const projects: Project[] = [
  {
    id: "advocacia-premium",
    title: "Quintela Vasques Advogados",
    category: "Site Institucional",
    kind: "Projeto conceito",
    description:
      "Site institucional completo para um escritório de advocacia fictício, com áreas de atuação, equipe, publicações e contato em cinco páginas navegáveis.",
    tags: ["React", "TypeScript", "Tailwind"],
    focus: ["Credibilidade", "Apresentação dos serviços", "Geração de contatos"],
    image: "/projetos/advocacia-premium/capa.jpg",
    url: "/projetos/advocacia-premium/",
  },
  {
    id: "fivem-optimizer",
    title: "FiveM Optimizer",
    category: "Aplicação Web",
    kind: "Estudo de interface",
    description:
      "Painel para montar um perfil de gráficos, mira e teclas do FiveM, com prévia ao vivo em uma rua desenhada em código e os comandos prontos para copiar.",
    tags: ["React", "TypeScript", "SVG"],
    focus: ["Prévia ao vivo", "Personalização", "Configuração"],
    image: "/projetos/fivem-optimizer/capa.jpg",
    url: "/projetos/fivem-optimizer/",
  },
  {
    id: "varandal-marcenaria",
    title: "Varandal Marcenaria",
    category: "Landing Page",
    kind: "Projeto conceito",
    description:
      "Landing page para uma marcenaria fictícia, em que o visitante desenha o próprio armário em escala e pede o orçamento com ele.",
    tags: ["React", "TypeScript", "Tailwind"],
    focus: ["Geração de pedidos", "Desenhador interativo", "Visual profissional"],
    image: "/projetos/varandal-marcenaria/capa.jpg",
    url: "/projetos/varandal-marcenaria/",
  },
];
