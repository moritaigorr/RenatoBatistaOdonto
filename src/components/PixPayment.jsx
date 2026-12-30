import React from "react";
import { pixRecipient } from "../config/contact";
import PixCopy from "./PixCopy";
import PixQRCode from "./PixQRCode";
import "../styles/pix-qr.css";

export default function PixPayment() {
  return (
    <details className="payment pix-payment">
      <summary>Informações para pagamento via Pix</summary>
      <div className="pix-panel">
        <PixQRCode recipient={pixRecipient} />
        <div className="pix-key-section">
          <p className="pix-label">OU PAGUE COM A CHAVE PIX</p>
          <p className="pix-key-value">(11) 99830-1310</p>
          <PixCopy />
        </div>
        <p className="pix-recipient">
          No aplicativo do banco, confirme o recebedor:{" "}
          <strong>Renato Augusto Batista da Silva</strong>.
        </p>
      </div>
    </details>
  );
}
