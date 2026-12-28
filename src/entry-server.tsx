import { StrictMode, type ReactNode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import AdvocaciaApp from "./demos/advocacia/App";
import { PAGES } from "./demos/advocacia/data";
import FivemApp from "./demos/fivem/App";
import MarcenariaApp from "./demos/marcenaria/App";

const html = (node: ReactNode) => renderToString(<StrictMode>{node}</StrictMode>);

/** Usado só no build: HTML de cada página, por caminho (veja scripts/prerender.mjs). */
export function render(): Record<string, string> {
  return {
    "/": html(<App />),
    "/projetos/fivem-optimizer/": html(<FivemApp />),
    "/projetos/varandal-marcenaria/": html(<MarcenariaApp />),
    ...Object.fromEntries(PAGES.map((page) => [page.href, html(<AdvocaciaApp page={page.key} />)])),
  };
}
