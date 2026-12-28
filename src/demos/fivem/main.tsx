import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import FivemApp from "./App";
import "./fivem.css";

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <FivemApp />
  </StrictMode>
);

if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
