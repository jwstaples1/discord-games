import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { WordGrid } from "./ui/WordGrid.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <WordGrid />
  </StrictMode>,
);
