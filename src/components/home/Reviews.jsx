import { contactLinks } from "../../config/contact";
import React from "react";

export default function Reviews() {
  return (
    <section className="reviews section" id="avaliacoes">
      <div className="reviews-intro">
        <p className="eyebrow">AVALIAÇÕES NO GOOGLE</p>
        <h2>
          O carinho de quem
          <br />
          já passou por aqui.
        </h2>
        <p>
          Conheça as avaliações compartilhadas no perfil do consultório no
          Google.
        </p>
      </div>
      <div className="rating-card">
        <p className="rating-source">Avaliação no Google</p>
        <div className="rating-line">
          <strong className="rating-score">5,0</strong>
          <span
            className="rating-stars"
            role="img"
            aria-label="5 de 5 estrelas"
          >
            ★★★★★
          </span>
        </div>
        <p className="rating-date">
          Nota consultada em 30/12/2026. Consulte o Google para informações
          atualizadas.
        </p>
        <div className="rating-actions">
          <a
            className="button"
            href={contactLinks.map}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver avaliações no Google ↗
          </a>
          <a
            className="review-write"
            href={contactLinks.review}
            target="_blank"
            rel="noopener noreferrer"
          >
            Escrever uma avaliação ↗
          </a>
        </div>
      </div>
    </section>
  );
}
