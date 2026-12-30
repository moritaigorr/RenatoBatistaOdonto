import React from "react";
import QuickLinks from "../components/quick-access/QuickLinks";
import About from "../components/quick-access/About";
import ContactLinks from "../components/quick-access/ContactLinks";
import "../styles/quick-access/01.css";
import "../styles/quick-access/02.css";
import "../styles/quick-access/03.css";
import "../styles/quick-access/04.css";

export default function QuickAccess() {
  return (
    <>
      <main className="page">
        <header className="profile">
          <div className="brand">
            <img src="/assets/logo-simbolo-novo.png" alt="" />
            <div>
              <span>O Dentista</span>
              <strong>da Vovó</strong>
              <small>e do Vovô também</small>
            </div>
          </div>
          <p className="location">SOROCABA · SP</p>
          <h1>
            Cuidado para sorrir
            <br />
            em todas as fases.
          </h1>
          <p>
            Odontologia e reabilitação oral para pessoas idosas, com acolhimento
            e respeito.
          </p>
          <a
            className="save-contact"
            href="/assets/contato-renato.vcf"
            download
          >
            ↓ &nbsp; Salvar contato na agenda
          </a>
        </header>
        <QuickLinks />
        <About />
        <ContactLinks />
        <footer>
          <p>
            <strong>Dr. Renato Batista</strong>
            <br />
            Cirurgião-dentista · CRO-SP 106740
          </p>
          <a href="/" target="_blank" rel="noopener noreferrer">
            Visitar o site completo ↗
          </a>
        </footer>
      </main>
    </>
  );
}
