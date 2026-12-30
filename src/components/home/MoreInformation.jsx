import { contactLinks } from "../../config/contact";
import React from "react";
import PixPayment from "../PixPayment";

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
          <a href="/acesso-rapido" target="_blank" rel="noopener noreferrer">
            Página de acesso rápido ↗
          </a>
          <a href="/assets/contato-renato.vcf" download>
            Salvar contato na agenda ↓
          </a>
          <a
            href={contactLinks.clinicInstagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram O Dentista da Vovó ↗
          </a>
          <a
            href={contactLinks.doctorInstagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram Dr. Renato ↗
          </a>
        </div>
        <PixPayment />
      </div>
    </section>
  );
}
