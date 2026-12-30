import { contactLinks } from "../config/contact";
import React from "react";
import Hero from "../components/home/Hero";
import Highlights from "../components/home/Highlights";
import Services from "../components/home/Services";
import ImplantStory from "../components/home/ImplantStory";
import About from "../components/home/About";
import Gallery from "../components/home/Gallery";
import Reviews from "../components/home/Reviews";
import Faq from "../components/home/Faq";
import Contact from "../components/home/Contact";
import MoreInformation from "../components/home/MoreInformation";
import "../styles/home/01.css";
import "../styles/home/02.css";
import "../styles/home/03.css";
import "../styles/home/04.css";
import "../styles/home/05.css";
import "../styles/home/06.css";
import "../styles/home/07.css";
import "../styles/home/08.css";
import "../styles/home/09.css";
import "../styles/home/10.css";
import "../styles/home/11.css";
import "../styles/home/12.css";
import "../styles/home/13.css";
import "../styles/home/14.css";
import "../styles/home/15.css";
import "../styles/home/16.css";

export default function Home() {
  return (
    <>
      <header>
        <a
          className="logo"
          href="#inicio"
          aria-label="O Dentista da Vovó — início"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="/assets/logo-simbolo-novo.png" alt="" />
          <span className="logo-wordmark">
            O Dentista
            <br />
            <strong>da Vovó</strong>
            <small>e do Vovô também</small>
          </span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#servicos" target="_blank" rel="noopener noreferrer">
            Cuidados
          </a>
          <a href="#doutor" target="_blank" rel="noopener noreferrer">
            O dentista
          </a>
          <a href="#contato" target="_blank" rel="noopener noreferrer">
            Contato
          </a>
        </nav>
        <a
          className="top-button"
          href={contactLinks.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp: agendar consulta ↗
        </a>
      </header>
      <main id="inicio">
        <Hero />
        <Highlights />
        <Services />
        <ImplantStory />
        <About />
        <Gallery />
        <Reviews />
        <Faq />
        <Contact />
        <MoreInformation />
      </main>
      <footer>
        <a
          className="logo footer-brand"
          href="#inicio"
          aria-label="O Dentista da Vovó — início"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="/assets/logo-simbolo-novo.png" alt="" />
          <span className="logo-wordmark">
            O Dentista
            <br />
            <strong>da Vovó</strong>
            <small>e do Vovô também</small>
          </span>
        </a>
        <span>Dr. Renato Batista · CRO-SP 106740</span>
        <a
          href={contactLinks.clinicInstagram}
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram ↗
        </a>
      </footer>
      <a
        className="mobile-contact"
        href={contactLinks.whatsapp}
        aria-label="Falar pelo WhatsApp para agendar"
        target="_blank"
        rel="noopener noreferrer"
      >
        Falar pelo WhatsApp <span aria-hidden="true">↗</span>
      </a>
    </>
  );
}
