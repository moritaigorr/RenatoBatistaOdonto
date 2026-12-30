import React, { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { createPixPayload } from "../lib/pix";
import "../styles/pix-qr.css";

export default function PixQRCode({ recipient }) {
  const [status, setStatus] = useState("");
  if (!recipient?.key || !recipient?.name || !recipient?.city) return null;

  const payload = createPixPayload(recipient);

  async function copyPayload() {
    try {
      await navigator.clipboard.writeText(payload);
      setStatus("Código Pix copiado.");
    } catch {
      setStatus(
        "Não foi possível copiar. Escaneie o QR Code ou copie a chave.",
      );
    }
  }

  return (
    <div className="pix-qr">
      <p>Escaneie o QR Code com o aplicativo do seu banco.</p>
      <QRCodeSVG
        value={payload}
        size={208}
        marginSize={4}
        role="img"
        aria-label="QR Code Pix para pagamento"
      />
      <button type="button" onClick={copyPayload}>
        Copiar código Pix
      </button>
      <span role="status" aria-live="polite">
        {status}
      </span>
      <p>
        Informe o valor no banco e confirme o recebedor: Renato Augusto Batista
        da Silva.
      </p>
    </div>
  );
}
