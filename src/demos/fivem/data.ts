export type Graphics = { texture: number; shadow: number; grass: number; reflection: number; lod: number; density: number };
export type GraphicsKey = keyof Graphics;

export type Option = { key: GraphicsKey; label: string; hint: string; tag: string; levels: [string, number][] };

/** `tag` é o nome da opção no arquivo gta5_settings.xml. */
export const options: Option[] = [
  { key: "texture", label: "Texturas", hint: "Usa memória da placa de vídeo.", tag: "TextureQuality", levels: [["Normal", 0], ["Alta", 1], ["Muito alta", 2]] },
  { key: "shadow", label: "Sombras", hint: "Costuma pesar bastante. Primeiro item a reduzir.", tag: "ShadowQuality", levels: [["Normal", 0], ["Alta", 1], ["Muito alta", 2], ["Ultra", 3]] },
  { key: "grass", label: "Grama", hint: "Pesa mais fora da cidade.", tag: "GrassQuality", levels: [["Normal", 0], ["Alta", 1], ["Muito alta", 2], ["Ultra", 3]] },
  { key: "reflection", label: "Reflexos", hint: "Aparece na lataria e nos vidros.", tag: "ReflectionQuality", levels: [["Normal", 0], ["Alta", 1], ["Muito alta", 2], ["Ultra", 3]] },
  { key: "lod", label: "Distância de detalhes", hint: "Até onde os prédios e as árvores aparecem completos.", tag: "LodScale", levels: [["Curta", 0], ["Média", 0.5], ["Longa", 1]] },
  { key: "density", label: "Movimento na cidade", hint: "Carros e pedestres. O servidor pode definir outro valor.", tag: "CityDensity", levels: [["Baixo", 0], ["Médio", 0.5], ["Alto", 1]] },
];

export const presets: { name: string; values: Graphics }[] = [
  { name: "Desempenho", values: { texture: 0, shadow: 0, grass: 0, reflection: 0, lod: 0, density: 0 } },
  { name: "Equilibrado", values: { texture: 1, shadow: 1, grass: 1, reflection: 1, lod: 0.5, density: 0.5 } },
  { name: "Qualidade", values: { texture: 2, shadow: 3, grass: 3, reflection: 3, lod: 1, density: 1 } },
];

export type Aim = { size: number; gap: number; thickness: number; dot: boolean; outline: boolean; color: string };

export const colors = [
  { name: "Branco", value: "#FFFFFF" },
  { name: "Verde", value: "#3DFF6E" },
  { name: "Ciano", value: "#22E6FF" },
  { name: "Amarelo", value: "#FFE100" },
  { name: "Vermelho", value: "#FF3B30" },
  { name: "Rosa", value: "#FF4FD8" },
];

export type Bind = { id: number; key: string; command: string };

/** F8 fica de fora: é a tecla que abre o console. */
export const keys = [
  ...Array.from({ length: 12 }, (_, i) => `F${i + 1}`).filter((key) => key !== "F8"),
  ..."BGHIJKLMNOPUXYZ",
  ...Array.from({ length: 10 }, (_, i) => `NUMPAD${i}`),
];

export type Profile = { graphics: Graphics; aim: Aim; binds: Bind[] };

export const START: Profile = {
  graphics: presets[1].values,
  aim: { size: 3, gap: 0, thickness: 1, dot: false, outline: true, color: "#FFFFFF" },
  binds: [
    { id: 1, key: "F5", command: "e handsup" },
    { id: 2, key: "F6", command: "e sit" },
  ],
};

export const graphicsText = (graphics: Graphics) =>
  options
    .map((item) => {
      const value = graphics[item.key];
      return `<${item.tag} value="${item.key === "lod" || item.key === "density" ? value.toFixed(6) : value}" />`;
    })
    .join("\n");

export function aimText({ size, gap, thickness, dot, outline, color }: Aim): string {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
  return [
    "cl_customCrosshair true",
    "cl_crosshairstyle 4",
    `cl_crosshairsize ${size}`,
    `cl_crosshairgap ${gap}`,
    `cl_crosshairthickness ${thickness}`,
    `cl_crosshairdot ${dot}`,
    `cl_crosshair_drawoutline ${outline}`,
    "cl_crosshaircolor 5",
    `cl_crosshaircolor_r ${r}`,
    `cl_crosshaircolor_g ${g}`,
    `cl_crosshaircolor_b ${b}`,
  ].join("; ");
}

/** Aspas e quebras de linha encerrariam o comando no console. */
export const cleanCommand = (text: string) => text.replace(/["\r\n]/g, "");

export const bindsText = (binds: Bind[]) =>
  binds
    .filter((bind) => bind.command.trim())
    .map((bind) => `bind keyboard ${bind.key} "${bind.command.trim()}"`)
    .join("\n");
