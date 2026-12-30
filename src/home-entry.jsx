import React from "react";
import { createRoot } from "react-dom/client";

async function renderPage() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const isQuickAccess =
    path === "/acesso-rapido" ||
    path === "/acesso-rapido.html" ||
    new URLSearchParams(window.location.search).get("pagina") ===
      "acesso-rapido";

  if (isQuickAccess) {
    document.title = "Contatos | O Dentista da Vovó";
    document.querySelector('meta[name="description"]').content =
      "Acesso rápido aos contatos de O Dentista da Vovó, em Sorocaba.";
  }

  const { default: Page } = isQuickAccess
    ? await import("./pages/QuickAccess")
    : await import("./pages/Home");

  createRoot(document.getElementById("root")).render(<Page />);
}

renderPage();
