import { contactLinks } from "../../config/contact";
import React from "react";

export default function About() {
  return (
    <section className="about section" id="doutor">
      <div className="about-photo">
        <img
          src="/assets/cartao-7.png"
          alt="Dr. Renato Batista, cirurgião-dentista"
          loading="lazy"
        />
      </div>
      <div>
        <p className="eyebrow">CONHEÇA SEU DENTISTA</p>
        <h2>
          Prazer, sou o<br />
          Dr. Renato Batista.
        </h2>
        <p>
          Conhecido como O Dentista da Vovó, o Dr. Renato é cirurgião-dentista
          com atuação voltada a pessoas idosas e à reabilitação oral com
          próteses e implantes.
        </p>
        <p>
          Acreditamos que um bom cuidado começa com atenção, conversa e respeito
          à história de cada paciente.
        </p>
        <a className="textlink" href={contactLinks.doctorInstagram}>
          Conheça nosso Instagram ↗
        </a>
      </div>
    </section>
  );
}
