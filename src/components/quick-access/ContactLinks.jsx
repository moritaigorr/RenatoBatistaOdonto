import { contactLinks, pixRecipient } from "../../config/contact";
import React from "react";
import PixCopy from "../PixCopy";
import PixQRCode from "../PixQRCode";

export default function ContactLinks() {
  return (
    <section className="links-section">
      <div className="section-title">
        <p className="label">TUDO EM UM SÓ LUGAR</p>
        <h2>Mais formas de contato</h2>
      </div>
      <div className="links-list">
        <a href={contactLinks.review}>
          <span>☆</span> Avaliar no Google <b>↗</b>
        </a>
        <a href={contactLinks.clinicInstagram}>
          <span>◎</span> Instagram da clínica <b>↗</b>
        </a>
        <a href={contactLinks.doctorInstagram}>
          <span>◎</span> Instagram do Dr. Renato <b>↗</b>
        </a>
        <a href={contactLinks.email}>
          <span>✉</span> Enviar e-mail <b>↗</b>
        </a>
        <a href={contactLinks.professionalProfile}>
          <span>✳</span> Perfil profissional <b>↗</b>
        </a>
        <a href={contactLinks.linkedin}>
          <span>in</span> LinkedIn <b>↗</b>
        </a>
      </div>
      <details className="payment">
        <summary>Informações para pagamento via Pix</summary>
        <div className="payment-content">
          <p>Chave Pix (telefone)</p>
          <strong>(11) 99830-1310</strong>
          <PixCopy />
          <PixQRCode recipient={pixRecipient} />
          <p>
            Confira o destinatário no aplicativo do seu banco antes de pagar.
          </p>
        </div>
      </details>
    </section>
  );
}
