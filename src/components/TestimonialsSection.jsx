import client from "../data/client.js";
import testimonials from "../data/testimonials.js";
import { safeExternalUrl } from "../utils/links.js";
import SectionHeading from "./SectionHeading.jsx";

export default function TestimonialsSection() {
  return (
    <section className="testimonials-section section-wrap" id="avaliacoes" aria-labelledby="testimonials-title">
      <SectionHeading titleId="testimonials-title" eyebrow="Experiências compartilhadas" title="Palavras de quem já viveu o cuidado." description="Relatos compartilhados publicamente nos destaques do Instagram de Vinicius." />
      <div className="testimonial-grid">
        {testimonials.map(({ quote, author, source }) => (
          <article className="testimonial-card" data-reveal key={quote}>
            <span className="quote-mark" aria-hidden="true">“</span>
            <p>{quote}</p>
            <footer className="testimonial-attribution">
              {author && <strong>{author}</strong>}
              <span>{source}</span>
            </footer>
            <span className="testimonial-stars" aria-hidden="true">✳</span>
          </article>
        ))}
      </div>
      <p className="testimonial-note">Relatos resumidos a partir de publicações públicas; nomes aparecem somente quando estavam visíveis no destaque. <a href={safeExternalUrl(client.testimonialsUrl)} target="_blank" rel="noopener noreferrer">Ver os destaques no Instagram ↗</a></p>
    </section>
  );
}
