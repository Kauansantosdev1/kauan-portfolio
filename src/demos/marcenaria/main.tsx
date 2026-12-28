import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import MarcenariaApp from "./App";
import "./marcenaria.css";

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <MarcenariaApp />
  </StrictMode>
);

if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
