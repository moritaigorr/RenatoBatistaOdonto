import { contactLinks } from "../../config/contact";
import React from "react";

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
          <a className="button" href={contactLinks.whatsapp}>
            Falar pelo WhatsApp <span>↗</span>
          </a>
          <a className="phone-button" href={contactLinks.phone}>
            Ligar: (11) 98983-1025
          </a>
          <a className="quick-access-button" href="/acesso-rapido">
            Acessar contatos rápidos ↗
          </a>
          <a className="secondary" href="#servicos">
            Conheça nossos cuidados ↓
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
      <div className="hero-image">
        <div className="image-label">
          <span>♥</span>
          <div>
            <strong>Um cuidado próximo</strong>
            <br />
            Em todas as fases da vida
          </div>
        </div>
      </div>
    </section>
  );
}
