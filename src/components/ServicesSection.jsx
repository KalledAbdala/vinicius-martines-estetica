import { serviceGroups } from "../data/services.js";
import client from "../data/client.js";
import { safeExternalUrl } from "../utils/links.js";
import SectionHeading from "./SectionHeading.jsx";
import { workCarouselItems } from "../data/media.js";
import WorkCarousel from "./WorkCarousel.jsx";

function getServiceWhatsAppUrl(service) {
  const url = new URL(`https://wa.me/${client.whatsappPhone}`);
  const message = `Olá, Vinicius! Vi sua prévia de site e gostaria de saber mais sobre ${service.name}, os valores e os horários disponíveis.`;
  url.searchParams.set("text", message);
  return safeExternalUrl(url.toString());
}

export default function ServicesSection() {
  return (
    <section className="services-section section-wrap" id="servicos" aria-labelledby="services-title">
      <SectionHeading titleId="services-title" eyebrow="Cuidado com a pele" title="Um ritual para você." description="Vinicius se apresenta como especialista em limpeza de pele e compartilha conteúdos sobre cuidados faciais. Consulte diretamente sobre procedimentos, indicação e disponibilidade." />
      {workCarouselItems.length > 0 && <WorkCarousel />}
      <div className="service-groups">
        {serviceGroups.map((group, groupIndex) => (
          <section className="service-group" key={group.id} aria-labelledby={`${group.id}-title`} data-reveal>
            <div className="service-group-heading" data-reveal><span>0{groupIndex + 1}</span><div><h3 id={`${group.id}-title`}>{group.name}</h3><p>{group.intro}</p></div></div>
            <div className="service-grid">
              {group.services.map((service, index) => (
                <article className="service-card" key={service.name} style={{ "--card-delay": `${(index % 3) * 70}ms` }}>
                  <span className="service-card-index">{String(index + 1).padStart(2, "0")}</span>
                  <h4>{service.name}</h4><p>{service.description}</p>
                  <div className="service-card-bottom"><span className="service-price">Consultar <small>valores</small></span><a href={getServiceWhatsAppUrl(service)} target="_blank" rel="noopener noreferrer" aria-label={`Consultar ${service.name} pelo WhatsApp`}>WhatsApp ↗</a></div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
      <p className="price-note">{client.availabilityNote}</p>
    </section>
  );
}
