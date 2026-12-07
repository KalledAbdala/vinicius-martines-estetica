import client from "../data/client.js";
import { safeExternalUrl } from "../utils/links.js";

function followPointer(event) {
  if (event.pointerType !== "mouse") return;

  const art = event.currentTarget;
  const bounds = art.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
  const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;

  art.style.setProperty("--pointer-x", x.toFixed(3));
  art.style.setProperty("--pointer-y", y.toFixed(3));
}

function resetPointer(event) {
  event.currentTarget.style.setProperty("--pointer-x", "0");
  event.currentTarget.style.setProperty("--pointer-y", "0");
}

export default function Hero() {
  return (
    <section className="hero section-wrap" id="inicio" aria-labelledby="hero-title">
      <div className="hero-copy" data-reveal>
        <p className="eyebrow"><span /> Estética e cuidado com a pele · Sorocaba</p>
        <p className="hero-brandline">{client.brandLine}</p>
        <h1 id="hero-title">O cuidado com a pele,<br /><em>como ritual.</em></h1>
        <p className="hero-description">{client.tagline} Vinicius é esteticista e especialista em limpeza de pele, com atendimento em Sorocaba.</p>
        <div className="hero-actions">
          <a className="button button-dark" href={safeExternalUrl(client.bookingUrl)} target="_blank" rel="noopener noreferrer">Agendar pelo WhatsApp <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="#servicos">Conheça os cuidados <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-proof"><strong>Atendimento personalizado</strong><span>Agende sua experiência em Sorocaba</span></div>
      </div>
      <div className="hero-art" data-reveal onPointerMove={followPointer} onPointerLeave={resetPointer} onPointerCancel={resetPointer}>
        <div className="hero-orbit orbit-one" aria-hidden="true" /><div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="hero-photo">{client.portrait ? <img src={client.portrait} alt="Vinicius Martines em seu espaço de atendimento" fetchPriority="high" /> : <span className="media-placeholder">Retrato do Vinicius<br />adicionar em public/images e configurar em src/data/client.js</span>}</div>
        <div className="hero-note"><span>LIMPEZA DE PELE · ESTÉTICA</span><strong>O cuidado é ritual</strong></div>
        <span className="hero-side-caption">VINICIUS MARTINES · SOROCABA / SP</span>
      </div>
    </section>
  );
}
