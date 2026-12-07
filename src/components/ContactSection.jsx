import client from "../data/client.js";
import { safeExternalUrl } from "../utils/links.js";

export default function ContactSection() {
  return (
    <section className="contact-section section-wrap" id="contato" aria-labelledby="contact-title">
      <div className="contact-card" data-reveal>
        <div><p className="eyebrow">Seu próximo passo</p><h2 id="contact-title">Vamos conversar sobre o seu cuidado?</h2><p>Fale com Vinicius para tirar dúvidas sobre os procedimentos e consultar horários disponíveis.</p></div>
        <div className="contact-actions"><a className="button button-light" href={safeExternalUrl(client.bookingUrl)} target="_blank" rel="noopener noreferrer">Dúvidas e agendamentos no WhatsApp <span aria-hidden="true">↗</span></a><a className="contact-social" href={safeExternalUrl(client.groupUrl)} target="_blank" rel="noopener noreferrer">Entrar no Grupo VIP ↗</a><a className="contact-social" href={safeExternalUrl(client.instagram)} target="_blank" rel="noopener noreferrer">Acompanhar no Instagram ↗</a><span>{client.location}</span></div>
        <span className="contact-orbit" aria-hidden="true" />
      </div>
    </section>
  );
}
