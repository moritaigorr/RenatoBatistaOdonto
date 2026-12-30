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
          Formado em Odontologia pela Universidade Cruzeiro do Sul em 2012, tem
          especialização em Implantodontia. Durante a graduação, foi bolsista do
          CNPq por dois anos em um projeto de iniciação científica.
        </p>
        <p>
          Sua pesquisa estudou a osmolaridade em amostras de saliva, plasma e
          urina de pessoas com paralisia cerebral e foi publicada no periódico
          Journal of Oral Pathology &amp; Medicine em 2011.
        </p>
        <p>
          Acreditamos que um bom cuidado começa com atenção, conversa e respeito
          à história de cada paciente.
        </p>
        <a
          className="textlink"
          href={contactLinks.doctorInstagram}
          target="_blank"
          rel="noopener noreferrer"
        >
          Conheça nosso Instagram ↗
        </a>
      </div>
    </section>
  );
}
