import React, { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { createPixPayload } from "../lib/pix";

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
      <p className="pix-label">PAGUE COM PIX</p>
      <h3>Escaneie o QR Code</h3>
      <p className="pix-instruction">
        Abra o aplicativo do seu banco para escanear ou copie o código abaixo.
      </p>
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
      <p className="pix-amount-note">
        O valor é informado no aplicativo do banco.
      </p>
    </div>
  );
}
