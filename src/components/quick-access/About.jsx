import React from "react";

export default function About() {
  return (
    <section className="about">
      <img
        src="/assets/cartao-2.png"
        alt="Dr. Renato ao lado de uma mulher sorrindo"
      />
      <div className="about-copy">
        <p className="label">PRAZER, DR. RENATO</p>
        <h2>
          Um cuidado próximo,
          <br />
          de verdade.
        </h2>
        <p>
          O Dr. Renato Batista é cirurgião-dentista e atua com atendimento para
          pessoas idosas e reabilitação oral.
        </p>
        <a href="/">Conheça nosso site completo ↗</a>
      </div>
    </section>
  );
}
