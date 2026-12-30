import { contactLinks } from "../../config/contact";
import React from "react";
import {
  FaGoogle,
  FaInstagram,
  FaRegEnvelope,
} from "react-icons/fa";
import PixPayment from "../PixPayment";

export default function ContactLinks() {
  return (
    <section className="links-section">
      <div className="section-title">
        <p className="label">TUDO EM UM SÓ LUGAR</p>
        <h2>Mais formas de contato</h2>
      </div>
      <div className="links-list">
        <a href={contactLinks.review} target="_blank" rel="noopener noreferrer">
          <FaGoogle className="contact-icon" aria-hidden="true" /> Avaliar no
          Google <b aria-hidden="true">↗</b>
        </a>
        <a
          href={contactLinks.clinicInstagram}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram className="contact-icon" aria-hidden="true" /> Instagram
          da clínica <b aria-hidden="true">↗</b>
        </a>
        <a
          href={contactLinks.doctorInstagram}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram className="contact-icon" aria-hidden="true" /> Instagram
          do Dr. Renato <b aria-hidden="true">↗</b>
        </a>
        <a href={contactLinks.email}>
          <FaRegEnvelope className="contact-icon" aria-hidden="true" /> Enviar
          e-mail <b aria-hidden="true">↗</b>
        </a>
      </div>
      <PixPayment />
    </section>
  );
}
