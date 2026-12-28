import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// O HTML pré-renderizado traz os estados iniciais das animações. Com "reduzir movimento" eles não
// existem, então nesse caso (e no modo de desenvolvimento) a página é montada do zero.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (container.firstElementChild && !reduceMotion) hydrateRoot(container, app);
else createRoot(container).render(app);
