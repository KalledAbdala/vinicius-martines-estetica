import client from "../data/client.js";
import SectionHeading from "./SectionHeading.jsx";

export default function AboutSection() {
  return (
    <section className="about-section" id="sobre" aria-labelledby="about-title">
      <div className="about-inner section-wrap">
        <div className="about-mark" data-reveal>
          <div className="about-mark-card">
            {client.logo ? <img src={client.logo} alt={`Logo de ${client.name}`} loading="lazy" /> : <span className="brand-initials" aria-label={`Logo de ${client.name} será adicionado`}>VM</span>}
          </div>
          <i aria-hidden="true" />
        </div>
        <div className="about-copy" data-reveal>
          <SectionHeading eyebrow="Um olhar cuidadoso" title="Beleza que começa em você." />
          <p>Vinicius Martines é esteticista e apresenta seu trabalho com foco em limpeza de pele. No perfil, compartilha orientações sobre rotina de cuidados, hidratação, peeling e segurança nos procedimentos. Os serviços e indicações devem ser confirmados diretamente com o profissional.</p>
          <div className="about-tags"><span>Limpeza de pele</span><span>Skincare</span><span>Estética facial</span><span>{client.location}</span></div>
        </div>
      </div>
    </section>
  );
}
