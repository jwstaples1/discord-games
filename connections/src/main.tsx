import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ConnectionsGame } from "./ui/ConnectionsGame.tsx";

import "./main.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConnectionsGame />
  </StrictMode>,
);
