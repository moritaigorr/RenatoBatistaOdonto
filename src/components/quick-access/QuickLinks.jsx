import { contactLinks } from "../../config/contact";
import React from "react";

export default function QuickLinks() {
  return (
    <section className="quick-links" aria-label="Contatos principais">
      <a
        className="link-card primary"
        href={contactLinks.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="link-icon" aria-hidden="true">
          ✆
        </span>
        <span>
          <strong>Falar pelo WhatsApp</strong>
          <small>Agende uma avaliação</small>
        </span>
        <span aria-hidden="true">↗</span>
      </a>
      <a className="link-card" href={contactLinks.phone}>
        <span className="link-icon" aria-hidden="true">
          ☎
        </span>
        <span>
          <strong>Ligar para o consultório</strong>
          <small>(11) 98983-1025</small>
        </span>
        <span aria-hidden="true">↗</span>
      </a>
      <a
        className="link-card"
        href={contactLinks.map}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="link-icon" aria-hidden="true">
          ⌖
        </span>
        <span>
          <strong>Como chegar</strong>
          <small>Jardim Vera Cruz · Sorocaba</small>
        </span>
        <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
