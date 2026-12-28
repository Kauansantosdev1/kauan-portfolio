// Coloca o conteúdo da página dentro de dist/index.html, para Google e visitantes
// receberem o texto pronto, sem esperar o JavaScript.
import { readFile, writeFile } from "node:fs/promises";

const MARKER = "<!--app-html-->";
const page = new URL("../dist/index.html", import.meta.url);
const { render } = await import("../node_modules/.tmp/ssr/entry-server.js");

const template = await readFile(page, "utf8");
if (!template.includes(MARKER)) throw new Error(`Marcador ${MARKER} não encontrado em index.html`);

await writeFile(page, template.replace(MARKER, () => render()));
console.log("✓ página pré-renderizada em dist/index.html");
