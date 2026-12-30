import { contactLinks } from "../../config/contact";
import React from "react";

export default function Contact() {
  return (
    <section className="contact section" id="contato">
      <div>
        <p className="eyebrow">ESTAMOS EM SOROCABA</p>
        <h2>
          Vamos conversar sobre
          <br />o seu sorriso?
        </h2>
        <p>Estamos aqui para acolher você e sua família.</p>
        <a
          className="button"
          href={contactLinks.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          Conversar pelo WhatsApp ↗
        </a>
      </div>
      <div className="contact-card">
        <h3>Venha nos visitar</h3>
        <p>
          Boulevard Vila Offices
          <br />
          Av. Santa Cruz, 327, sala 14, bloco 2<br />
          Jardim Vera Cruz · Sorocaba, SP
        </p>
        <a href={contactLinks.map} target="_blank" rel="noopener noreferrer">
          Como chegar pelo mapa ↗
        </a>
        <hr />
        <a className="contact-phone" href={contactLinks.phone}>
          Ligar: (11) 98983-1025
        </a>
        <br />
        <a className="contact-email" href={contactLinks.email}>
          odontorenatobatista@gmail.com
        </a>
      </div>
    </section>
  );
}
