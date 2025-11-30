import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import SmoothScrollProvider from "./lib/useLenisScroll.jsx";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SmoothScrollProvider>
      <App />
    </SmoothScrollProvider>
  </StrictMode>
);
