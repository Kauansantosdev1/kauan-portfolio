export const BASE = "/projetos/advocacia-premium/";

/** Escritório fictício. Para trocar o nome no site inteiro, mude aqui e nos títulos em projetos/. */
export const FIRM = "Quintela Vasques";

export type PageKey = "inicio" | "escritorio" | "areas" | "publicacoes" | "contato";

export const PAGES: { key: PageKey; label: string; href: string }[] = [
  { key: "inicio", label: "Início", href: BASE },
  { key: "escritorio", label: "Escritório", href: `${BASE}escritorio/` },
  { key: "areas", label: "Áreas de atuação", href: `${BASE}areas/` },
  { key: "publicacoes", label: "Publicações", href: `${BASE}publicacoes/` },
  { key: "contato", label: "Contato", href: `${BASE}contato/` },
];

export type Area = { id: string; name: string; summary: string; text: string; services: string[] };

export const areas: Area[] = [
  {
    id: "empresarial",
    name: "Empresarial e contratos",
    summary: "Contratos, sociedades e operações do dia a dia da empresa.",
    text: "Assessoria permanente ou por projeto a empresas de pequeno e médio porte, da constituição da sociedade à negociação com clientes e fornecedores.",
    services: ["Elaboração e revisão de contratos", "Acordos de sócios", "Constituição e reorganização societária", "Compra e venda de participações"],
  },
  {
    id: "contencioso",
    name: "Contencioso cível",
    summary: "Representação em processos judiciais e arbitragens.",
    text: "Condução de disputas contratuais, societárias e de responsabilidade civil, com avaliação prévia de riscos, custos e alternativas de acordo.",
    services: ["Ações de cobrança e indenização", "Disputas contratuais", "Recursos aos tribunais", "Negociação e mediação"],
  },
  {
    id: "trabalhista",
    name: "Trabalhista",
    summary: "Consultoria preventiva e defesa em reclamações.",
    text: "Atuação junto às áreas de recursos humanos para reduzir riscos nas relações de trabalho e defesa em processos administrativos e judiciais.",
    services: ["Contratos e políticas internas", "Desligamentos e acordos", "Defesa em reclamações trabalhistas", "Negociações coletivas"],
  },
  {
    id: "tributario",
    name: "Tributário",
    summary: "Orientação fiscal, defesas e recuperação de tributos.",
    text: "Análise da carga tributária de operações e contratos e representação do contribuinte perante o fisco e o Judiciário.",
    services: ["Consultoria sobre tributos", "Defesa em autos de infração", "Parcelamentos e transações", "Pedidos de restituição"],
  },
  {
    id: "imobiliario",
    name: "Imobiliário",
    summary: "Compra, venda, locação e regularização de imóveis.",
    text: "Apoio a proprietários, locatários e investidores em todas as etapas do negócio, com verificação de documentos antes da assinatura.",
    services: ["Análise de matrícula e certidões", "Contratos de compra e venda", "Locações comerciais", "Regularização e usucapião"],
  },
  {
    id: "familia",
    name: "Família e sucessões",
    summary: "Planejamento patrimonial, inventários e divórcios.",
    text: "Atendimento reservado a famílias na organização do patrimônio, na sucessão e na solução de conflitos, com prioridade para o consenso.",
    services: ["Inventário judicial e extrajudicial", "Testamentos e doações", "Divórcio e partilha", "Guarda e alimentos"],
  },
];

/** Equipe fictícia, como informa a faixa no topo de todas as páginas. */
export const team = [
  { name: "Helena Quintela", role: "Sócia", areas: "Empresarial e contratos, Tributário" },
  { name: "Otávio Vasques", role: "Sócio", areas: "Contencioso cível, Imobiliário" },
  { name: "Lívia Quintela", role: "Sócia", areas: "Família e sucessões" },
  { name: "Renato Vasques", role: "Sócio", areas: "Trabalhista" },
];

export type Article = { id: string; area: string; title: string; lead: string; body: string[] };

export const articles: Article[] = [
  {
    id: "inventario-em-cartorio",
    area: "Família e sucessões",
    title: "Quando o inventário pode ser feito em cartório",
    lead: "O procedimento extrajudicial costuma ser mais simples, mas depende de consenso entre os herdeiros.",
    body: [
      "O inventário por escritura pública é possível, em regra, quando todos os herdeiros concordam com a partilha. A participação de um advogado é obrigatória também nesse formato.",
      "A existência de testamento ou de herdeiro menor de idade não impede necessariamente o uso do cartório, mas traz exigências adicionais que precisam ser verificadas em cada caso.",
      "O Código de Processo Civil prevê o prazo de dois meses, contados do falecimento, para a abertura do inventário. O atraso pode gerar multa sobre o imposto de transmissão, conforme a lei de cada estado.",
    ],
  },
  {
    id: "contrato-de-prestacao-de-servicos",
    area: "Empresarial e contratos",
    title: "Cinco pontos a verificar em um contrato de prestação de serviços",
    lead: "Boa parte das disputas começa em cláusulas genéricas sobre escopo, prazo e encerramento.",
    body: [
      "O escopo deve descrever o que será entregue e também o que não está incluído. Prazos e critérios de aceite precisam ser objetivos, para que as partes saibam quando a obrigação foi cumprida.",
      "Preço, forma de pagamento e índice de reajuste merecem redação clara, assim como as multas por atraso, que devem ser proporcionais.",
      "Por fim, convém definir como o contrato pode ser encerrado, com que antecedência e o que acontece com os serviços em andamento, além do foro para eventual disputa.",
    ],
  },
  {
    id: "prazo-verbas-trabalhistas",
    area: "Trabalhista",
    title: "Prazos para discutir verbas após o fim do contrato de trabalho",
    lead: "A Constituição estabelece dois limites diferentes, que correm ao mesmo tempo.",
    body: [
      "A ação trabalhista deve ser proposta em até dois anos após o término do contrato. Dentro desse prazo, podem ser discutidos os créditos dos cinco anos anteriores ao ajuizamento.",
      "Para a empresa, isso significa conservar documentos como registros de ponto, recibos e comprovantes de depósito durante todo o período em que podem ser exigidos.",
      "A organização desses arquivos no momento do desligamento reduz custos e dá mais segurança a uma eventual negociação.",
    ],
  },
];
