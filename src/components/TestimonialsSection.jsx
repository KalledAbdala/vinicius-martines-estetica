import client from "../data/client.js";
import { safeExternalUrl } from "../utils/links.js";
import SectionHeading from "./SectionHeading.jsx";

export default function TestimonialsSection() {
  return (
    <section className="testimonials-section section-wrap" id="avaliacoes" aria-labelledby="testimonials-title">
      <SectionHeading titleId="testimonials-title" eyebrow="Experiências compartilhadas" title="Palavras de quem já viveu o cuidado." description="Vinicius mantém um destaque público de depoimentos no Instagram. Consulte as mensagens originais por lá." />
      <div className="testimonial-grid">
        <article className="testimonial-card" data-reveal>
          <span className="quote-mark" aria-hidden="true">“</span>
          <p>Conheça os relatos compartilhados por pacientes no destaque “Depoimentos”.</p>
          <a href={safeExternalUrl(client.testimonialsUrl)} target="_blank" rel="noopener noreferrer">Ver depoimentos no Instagram ↗</a>
          <span className="testimonial-stars" aria-hidden="true">✳</span>
        </article>
      </div>
      <p className="testimonial-note">Nenhum relato foi transcrito nesta prévia; consulte as publicações originais no perfil.</p>
    </section>
  );
}
