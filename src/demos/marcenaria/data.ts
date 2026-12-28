export const BASE = "/projetos/varandal-marcenaria/";

export type Finish = { id: string; name: string; color: string; grain?: string; edge: string };

export const finishes: Finish[] = [
  { id: "carvalho", name: "Carvalho", color: "#C99C66", grain: "#B0824D", edge: "#7E5A31" },
  { id: "nogueira", name: "Nogueira", color: "#7A5238", grain: "#643F29", edge: "#3E2618" },
  { id: "branco", name: "Branco", color: "#F7F7F5", edge: "#8B9099" },
  { id: "grafite", name: "Grafite", color: "#474C52", edge: "#23272B" },
  { id: "salvia", name: "Sálvia", color: "#93A48F", edge: "#55654F" },
];

export const modules = ["Cabideiro", "Prateleiras", "Gavetas"] as const;
export type Module = (typeof modules)[number];

export type Plan = { width: number; height: number; finish: string; open: boolean; parts: Module[] };

export const LIMITS = { width: [120, 400], height: [200, 280] } as const;

/** Cada módulo tem no máximo 90 cm: acima disso a prateleira cede. */
export const moduleCount = (width: number) => Math.ceil(width / 90);

export const START: Plan = {
  width: 270,
  height: 240,
  finish: "carvalho",
  open: true,
  parts: ["Cabideiro", "Gavetas", "Prateleiras", "Cabideiro", "Prateleiras"],
};

export const meters = (cm: number) => `${(cm / 100).toFixed(2).replace(".", ",")} m`;

export function describe(plan: Plan): string {
  const parts = plan.parts.slice(0, moduleCount(plan.width));
  const list = modules
    .map((name) => ({ name, total: parts.filter((part) => part === name).length }))
    .filter((item) => item.total > 0)
    .map((item) => `${item.total} de ${item.name.toLowerCase()}`)
    .join(", ");
  const finish = finishes.find((item) => item.id === plan.finish)!.name.toLowerCase();
  return `Armário de ${meters(plan.width)} por ${meters(plan.height)}, acabamento ${finish}, módulos: ${list}.`;
}

export const steps = [
  { title: "Conversa e medidas", text: "Você envia o desenho ou descreve o ambiente. Marcamos uma visita para medir o espaço e entender o uso." },
  { title: "Projeto e orçamento", text: "Você recebe o projeto com as medidas finais, os materiais e o valor. Nada é cortado antes da sua aprovação." },
  { title: "Produção", text: "As peças são cortadas, encabeçadas e pré-montadas na oficina, onde os ajustes são mais fáceis." },
  { title: "Montagem", text: "A mesma equipe que produziu instala, regula portas e gavetas e deixa o ambiente limpo." },
];

export const questions = [
  { q: "Qual material vocês usam?", a: "Chapas de MDF ou MDP com revestimento melamínico na maior parte dos móveis. Em cozinhas, banheiros e lavanderias, usamos chapas resistentes à umidade." },
  { q: "Quanto tempo demora?", a: "O prazo depende do tamanho do projeto e entra por escrito no orçamento, contado a partir da aprovação das medidas finais." },
  { q: "Preciso saber as medidas exatas?", a: "Não. Uma medida aproximada basta para o primeiro orçamento. As definitivas são tiradas por nós, no local." },
  { q: "Vocês fazem um móvel só?", a: "Sim. De um nicho a um apartamento inteiro, o processo é o mesmo." },
];
