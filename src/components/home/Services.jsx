import { contactLinks } from "../../config/contact";
import React from "react";

export default function Services() {
  return (
    <section className="services section" id="servicos">
      <div className="section-top">
        <div>
          <p className="eyebrow">CUIDADO EM CADA DETALHE</p>
          <h2>
            Um jeito mais humano
            <br />
            de cuidar de você.
          </h2>
        </div>
        <p>
          O atendimento é pensado para as necessidades da pessoa idosa, com
          espaço para conversar e esclarecer dúvidas.
        </p>
      </div>
      <div className="grid">
        <article>
          <div className="icon">✳</div>
          <h3>Reabilitação oral</h3>
          <p>
            Uma avaliação cuidadosa para entender as necessidades de saúde bucal
            e função mastigatória.
          </p>
          <a
            href={contactLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Saiba mais ↗
          </a>
        </article>
        <article>
          <div className="icon">◡</div>
          <h3>Próteses e implantes</h3>
          <p>
            Possibilidades de tratamento conversadas e avaliadas individualmente
            para cada paciente.
          </p>
          <a
            href={contactLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Saiba mais ↗
          </a>
        </article>
        <article>
          <div className="icon">♡</div>
          <h3>Acolhimento</h3>
          <p>
            Um cuidado com paciência e respeito, para que pacientes e familiares
            se sintam à vontade.
          </p>
          <a
            href={contactLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Converse conosco ↗
          </a>
        </article>
      </div>
    </section>
  );
}
