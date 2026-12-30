import React from "react";

export default function Gallery() {
  return (
    <section className="gallery section" id="galeria">
      <div className="gallery-heading">
        <div>
          <p className="eyebrow">CUIDADO DE PERTO</p>
          <h2>
            Encontros que fazem
            <br />a diferença.
          </h2>
        </div>
        <p>Momentos compartilhados pelo Dr. Renato em seu cartão digital.</p>
      </div>
      <div className="gallery-grid">
        <img
          src="/assets/cartao-1.png"
          alt="Dr. Renato ao lado de um homem sorrindo"
          loading="lazy"
        />
        <img
          src="/assets/cartao-3.png"
          alt="Dr. Renato ao lado de uma mulher sorrindo"
          loading="lazy"
        />
        <img
          src="/assets/cartao-4.png"
          alt="Dr. Renato ao lado de um homem no consultório"
          loading="lazy"
        />
        <img
          src="/assets/cartao-5.png"
          alt="Dr. Renato ao lado de uma mulher"
          loading="lazy"
        />
      </div>
    </section>
  );
}
