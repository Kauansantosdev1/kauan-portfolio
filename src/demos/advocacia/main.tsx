import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import AdvocaciaApp from "./App";
import type { PageKey } from "./data";
import "./advocacia.css";

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <AdvocaciaApp page={container.dataset.page as PageKey} />
  </StrictMode>
);

if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
