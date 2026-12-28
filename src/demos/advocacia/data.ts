export const BASE = "/projetos/advocacia-premium/";

export type PageKey = "inicio" | "areas" | "escritorio" | "contato";

export const PAGES: { key: PageKey; label: string; href: string }[] = [
  { key: "inicio", label: "Início", href: BASE },
  { key: "areas", label: "Áreas", href: `${BASE}areas/` },
  { key: "escritorio", label: "Escritório", href: `${BASE}escritorio/` },
  { key: "contato", label: "Contato", href: `${BASE}contato/` },
];

export type Area = {
  id: string;
  /** Texto curto da aba da pasta. */
  tab: string;
  name: string;
  situation: string;
  text: string;
  documents: string[];
  /** Informação geral que ajuda a pessoa a não perder tempo. */
  note: string;
  cases: string[];
};

export const areas: Area[] = [
  {
    id: "trabalho",
    tab: "Trabalho",
    name: "Direito do Trabalho",
    situation: "Fui demitido ou não recebi o que deviam",
    text: "Conferimos as contas da rescisão, as horas extras e os depósitos do FGTS antes de falar em processo.",
    documents: ["Carteira de trabalho", "Termo de rescisão", "Holerites", "Registros de ponto e mensagens"],
    note: "Depois da saída, o prazo para entrar com a ação é de 2 anos.",
    cases: ["Verbas de rescisão", "Horas extras", "Trabalho sem registro", "Acordos"],
  },
  {
    id: "familia",
    tab: "Família",
    name: "Direito de Família",
    situation: "Vou me separar ou preciso falar de pensão",
    text: "Buscamos primeiro o acordo. Quando ele não é possível, explicamos cada etapa do processo.",
    documents: ["Certidão de casamento", "Certidão de nascimento dos filhos", "Comprovantes de renda", "Lista de bens"],
    note: "Quando existe acordo, parte dos casos pode ser resolvida em cartório.",
    cases: ["Divórcio", "Guarda e convivência", "Pensão alimentícia", "União estável"],
  },
  {
    id: "heranca",
    tab: "Herança",
    name: "Inventário e Sucessões",
    situation: "Perdi um familiar e há bens para dividir",
    text: "Organizamos os documentos da família e indicamos se o inventário pode ser feito em cartório.",
    documents: ["Certidão de óbito", "Documentos dos herdeiros", "Documentos dos bens", "Testamento, se houver"],
    note: "O prazo legal para abrir o inventário é de 2 meses após o falecimento.",
    cases: ["Inventário", "Partilha de bens", "Testamento", "Planejamento da sucessão"],
  },
  {
    id: "empresa",
    tab: "Empresa",
    name: "Direito Empresarial",
    situation: "Minha empresa tem um contrato ou uma dívida em aberto",
    text: "Lemos o contrato, apontamos os riscos em linguagem simples e negociamos com a outra parte.",
    documents: ["Contrato social", "Contrato em discussão", "Notas fiscais", "E-mails e mensagens trocadas"],
    note: "Se o contrato ainda não foi assinado, traga antes de assinar.",
    cases: ["Revisão de contratos", "Cobrança", "Entrada e saída de sócios", "Notificações"],
  },
  {
    id: "consumo",
    tab: "Consumo",
    name: "Direito do Consumidor",
    situation: "Comprei, deu problema e ninguém resolve",
    text: "Avaliamos a compra, a cobrança ou o serviço e tentamos a solução direta com a empresa.",
    documents: ["Nota ou comprovante", "Protocolos de atendimento", "Fotos do problema", "Faturas e mensagens"],
    note: "Guarde os protocolos: eles mostram que você tentou resolver.",
    cases: ["Produto com defeito", "Cobrança indevida", "Nome negativado", "Serviço não entregue"],
  },
];
