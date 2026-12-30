import { contactLinks } from "../../config/contact";
import React from "react";
import MagneticLink from "../MagneticLink";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="pill">✦ ODONTOLOGIA PARA IDOSOS EM SOROCABA</div>
        <h1>
          Cuidar do sorriso é cuidar <em>da vida.</em>
        </h1>
        <p>
          Um atendimento acolhedor para cuidar da saúde bucal, do conforto e da
          confiança de quem você ama.
        </p>
        <div className="buttons">
          <MagneticLink className="button" href={contactLinks.whatsapp}>
            Falar pelo WhatsApp <span>↗</span>
          </MagneticLink>
          <a
            className="quick-access-button"
            href="/acesso-rapido"
            target="_blank"
            rel="noopener noreferrer"
          >
            Acessar contatos rápidos ↗
          </a>
        </div>
        <div className="doctor">
          <span>✳</span>
          <p>
            <strong>Dr. Renato Batista</strong>
            <br />
            Cirurgião-dentista · CRO-SP 106740
          </p>
        </div>
      </div>
      <div className="hero-image" aria-hidden="true" />
      <div className="image-label">
        <span>♥</span>
        <div>
          <strong>Um cuidado próximo</strong>
          <br />
          Em todas as fases da vida
        </div>
      </div>
    </section>
  );
}
