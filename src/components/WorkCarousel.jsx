import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { workCarouselItems } from "../data/media.js";
import client from "../data/client.js";
import { safeExternalUrl } from "../utils/links.js";

gsap.registerPlugin(ScrollTrigger);

export default function WorkCarousel() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const triggerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const lastIndex = workCarouselItems.length - 1;

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!section || !stage || !track || lastIndex < 1) return undefined;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopPreference = window.matchMedia("(min-width: 701px)");
    let context;

    const setup = () => {
      context?.revert();
      triggerRef.current = null;
      track.style.removeProperty("transform");
      setActiveIndex(0);

      if (motionPreference.matches || !desktopPreference.matches) return;

      context = gsap.context(() => {
        const tween = gsap.to(track, {
          x: () => -(track.scrollWidth - stage.clientWidth),
          ease: "none",
          scrollTrigger: {
            id: "vinicius-work-carousel",
            trigger: section,
            pin: stage,
            start: "top top",
            end: () => `+=${track.scrollWidth - stage.clientWidth}`,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: ({ progress }) => {
              const current = Math.round(progress * lastIndex);
              setActiveIndex((previous) => previous === current ? previous : current);
            },
          },
        });
        triggerRef.current = tween.scrollTrigger;
      }, section);
      ScrollTrigger.refresh();
    };

    setup();
    motionPreference.addEventListener("change", setup);
    desktopPreference.addEventListener("change", setup);
    const resizeObserver = new ResizeObserver(() => ScrollTrigger.refresh());
    resizeObserver.observe(stage);

    return () => {
      motionPreference.removeEventListener("change", setup);
      desktopPreference.removeEventListener("change", setup);
      resizeObserver.disconnect();
      context?.revert();
      triggerRef.current = null;
    };
  }, [lastIndex]);

  function goToSlide(index) {
    const nextIndex = Math.max(0, Math.min(index, lastIndex));
    const trigger = triggerRef.current;

    if (trigger && lastIndex > 0) {
      const destination = trigger.start + ((trigger.end - trigger.start) * nextIndex) / lastIndex;
      window.scrollTo({ top: destination, behavior: "smooth" });
      return;
    }

    const track = trackRef.current;
    track?.scrollTo({ left: nextIndex * track.clientWidth, behavior: "smooth" });
    setActiveIndex(nextIndex);
  }

  function updateActiveSlide(event) {
    const track = event.currentTarget;
    if (track.clientWidth) setActiveIndex(Math.round(track.scrollLeft / track.clientWidth));
  }

  return (
    <section className="work-carousel" ref={sectionRef} aria-label={`Trabalhos de estética de ${client.name}`}>
      <div className="work-carousel-viewport" ref={stageRef}>
        <div className="gallery-controls" aria-label="Navegação dos trabalhos">
          <span aria-live="polite">{String(activeIndex + 1).padStart(2, "0")} / {String(workCarouselItems.length).padStart(2, "0")}</span>
          <button type="button" aria-label="Trabalho anterior" onClick={() => goToSlide(activeIndex - 1)} disabled={activeIndex === 0}>←</button>
          <button type="button" aria-label="Próximo trabalho" onClick={() => goToSlide(activeIndex + 1)} disabled={activeIndex === lastIndex}>→</button>
        </div>

        <div className="care-screen">
          <div className="care-track" ref={trackRef} onScroll={updateActiveSlide}>
            {workCarouselItems.map((item, index) => (
              <article className="care-slide" key={item.src} aria-label={`${index + 1} de ${workCarouselItems.length}`}>
                <div className="care-slide-image">
                  <img src={item.src} alt={item.alt} loading={index === 0 ? "eager" : "lazy"} />
                  <span className="slide-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="care-slide-copy">
                  <small>{item.category}</small>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                  <a className="button button-light" href={safeExternalUrl(client.bookingUrl)} target="_blank" rel="noopener noreferrer">
                    Agendar pelo WhatsApp <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
