import { pixKey } from "../config/contact";
import React, { useState } from "react";

export default function PixCopy() {
  const [status, setStatus] = useState("");

  async function copyPix() {
    try {
      await navigator.clipboard.writeText(pixKey);
      setStatus("Chave copiada. Confira o destinatário no seu banco.");
    } catch {
      setStatus(
        "Não foi possível copiar. Digite a chave exibida acima no aplicativo do seu banco.",
      );
    }
  }

  return (
    <>
      <button type="button" onClick={copyPix}>
        Copiar chave Pix
      </button>
      <span id="pix-status" role="status" aria-live="polite">
        {status}
      </span>
    </>
  );
}
