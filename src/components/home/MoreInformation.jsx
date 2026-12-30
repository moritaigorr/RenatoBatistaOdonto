import { contactLinks, pixRecipient } from "../../config/contact";
import React from "react";
import PixCopy from "../PixCopy";
import PixQRCode from "../PixQRCode";

export default function MoreInformation() {
  return (
    <section className="more section" aria-labelledby="more-title">
      <div>
        <p className="eyebrow">OUTRAS INFORMAÇÕES</p>
        <h2 id="more-title">
          Mais formas de
          <br />
          ficar em contato.
        </h2>
      </div>
      <div className="more-content">
        <div className="more-links">
          <a href="/acesso-rapido">Página de acesso rápido ↗</a>
          <a href="/assets/contato-renato.vcf" download>
            Salvar contato na agenda ↓
          </a>
          <a href={contactLinks.clinicInstagram}>
            Instagram O Dentista da Vovó ↗
          </a>
          <a href={contactLinks.doctorInstagram}>Instagram Dr. Renato ↗</a>
          <a href={contactLinks.professionalProfile}>Perfil profissional ↗</a>
          <a href={contactLinks.linkedin}>LinkedIn ↗</a>
        </div>
        <details className="payment">
          <summary>Informações para pagamento via Pix</summary>
          <div className="payment-body">
            <p>Chave Pix (telefone):</p>
            <p className="pix-key">(11) 99830-1310</p>
            <PixCopy />
            <PixQRCode recipient={pixRecipient} />
            <p>
              Antes de concluir o pagamento, confira os dados do destinatário no
              aplicativo do seu banco.
            </p>
          </div>
        </details>
      </div>
    </section>
  );
}
