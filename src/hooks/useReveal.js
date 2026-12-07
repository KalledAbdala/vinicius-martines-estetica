import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useReveal() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = gsap.utils.toArray("[data-reveal]:not(.testimonial-card):not(.service-group)");

    if (reducedMotion) return undefined;

    const context = gsap.context(() => {
      targets.forEach((target, index) => {
        gsap.fromTo(target,
          { autoAlpha: 0, y: 52, rotateX: 2, filter: "blur(6px)" },
          {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            filter: "blur(0px)",
            duration: 1,
            delay: (index % 3) * 0.07,
            ease: "power3.out",
            clearProps: "willChange",
            scrollTrigger: {
              trigger: target,
              start: "top 90%",
              toggleActions: "play none none none",
              once: true,
            },
          },
        );
      });

      gsap.fromTo(".service-card",
        { autoAlpha: 0, clipPath: "inset(12% 0 0 0)", filter: "blur(4px)" },
        {
          autoAlpha: 1,
          clipPath: "inset(0% 0 0 0)",
          filter: "blur(0px)",
          duration: 0.75,
          stagger: 0.09,
          ease: "power2.out",
          clearProps: "clipPath,filter,opacity,visibility",
          scrollTrigger: {
            trigger: ".service-grid",
            start: "top 86%",
            toggleActions: "play none none none",
            once: true,
          },
        },
      );

      gsap.fromTo(".testimonial-card",
        { autoAlpha: 0, y: 38, rotateY: 4 },
        {
          autoAlpha: 1,
          y: 0,
          rotateY: 0,
          duration: 0.85,
          stagger: 0.16,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: ".testimonial-grid",
            start: "top 86%",
            toggleActions: "play none none none",
            once: true,
          },
        },
      );
    });

    return () => context.revert();
  }, []);
}
