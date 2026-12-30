import { contactLinks } from "../../config/contact";
import React from "react";

export default function Faq() {
  return (
    <section className="faq section" id="duvidas">
      <div className="faq-intro">
        <p className="eyebrow">ESTAMOS AQUI PARA AJUDAR</p>
        <h2>
          Dúvidas antes
          <br />
          da consulta?
        </h2>
        <p>Você e sua família podem conversar conosco antes de agendar.</p>
        <a
          className="faq-contact"
          href={contactLinks.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          Perguntar pelo WhatsApp ↗
        </a>
      </div>
      <div className="faq-list">
        <details>
          <summary>Como faço para agendar uma avaliação?</summary>
          <p>
            Fale com a equipe pelo{" "}
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>{" "}
            ou ligue para <a href={contactLinks.phone}>(11) 98983-1025</a>. Você
            pode pedir informações sobre horários e atendimento.
          </p>
        </details>
        <details>
          <summary>Onde fica o consultório?</summary>
          <p>
            Estamos no Boulevard Vila Offices, Av. Santa Cruz, 327, sala 14,
            bloco 2, Jardim Vera Cruz, Sorocaba.{" "}
            <a
              href={contactLinks.map}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abra o mapa para traçar sua rota.
            </a>
          </p>
        </details>
        <details>
          <summary>Posso tirar dúvidas sobre próteses e implantes?</summary>
          <p>
            Sim. Entre em contato para conversar sobre suas dúvidas. As
            possibilidades de tratamento são avaliadas individualmente.
          </p>
        </details>
        <details>
          <summary>
            Posso perguntar sobre acompanhante e acessibilidade?
          </summary>
          <p>
            Sim. Entre em contato antes da consulta para verificar as
            necessidades de acompanhamento e acesso ao consultório.
          </p>
        </details>
        <details>
          <summary>O que devo levar para a primeira consulta?</summary>
          <p>
            Antes da consulta, pergunte à equipe quais documentos, exames ou
            informações são necessários para o seu atendimento.
          </p>
        </details>
      </div>
    </section>
  );
}
