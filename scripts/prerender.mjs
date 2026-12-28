// Coloca o conteúdo de cada página dentro do HTML em dist/, para Google e visitantes
// receberem o texto pronto, sem esperar o JavaScript.
import { readFile, writeFile } from "node:fs/promises";

const MARKER = "<!--app-html-->";
const { render } = await import("../node_modules/.tmp/ssr/entry-server.js");

for (const [path, html] of Object.entries(render())) {
  const file = new URL(`../dist${path}index.html`, import.meta.url);
  const template = await readFile(file, "utf8");
  if (!template.includes(MARKER)) throw new Error(`Marcador ${MARKER} não encontrado em ${path}`);
  await writeFile(file, template.replace(MARKER, () => html));
  console.log(`✓ página pré-renderizada: ${path}`);
}
