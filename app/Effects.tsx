"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Effects() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // videos so tocam enquanto visiveis
    gsap.utils.toArray<HTMLVideoElement>("video[data-lazy]").forEach((v) =>
      ScrollTrigger.create({
        trigger: v,
        start: "top bottom",
        end: "bottom top",
        onToggle: (s) => (s.isActive ? v.play().catch(() => {}) : v.pause()),
      }),
    );

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };

      gsap.from(".hero-word .l", { yPercent: 110, duration: 1.2, ease: "power4.out", stagger: 0.07 });
      gsap.from(".hero-title .ln > span", { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.12, delay: 0.3 });
      gsap.from(".hero-pill, .hero-note, .hero-scroll", { opacity: 0, duration: 1, delay: 1, stagger: 0.1 });
      gsap.to(".hero-media video", { scale: 1.15, ease: "none", scrollTrigger: hero });
      gsap.to(".hero-word", { yPercent: -28, ease: "none", scrollTrigger: hero });
      gsap.to(".hero-title", { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: hero });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) =>
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        }),
      );

      gsap.utils.toArray<HTMLElement>(".float").forEach((el, i) =>
        gsap.to(el, {
          y: (i % 2 ? -1 : 1) * 120,
          ease: "none",
          scrollTrigger: { trigger: ".sobre", start: "top bottom", end: "bottom top", scrub: 1 },
        }),
      );

      gsap.utils.toArray<HTMLElement>(".peca-media, .tr-strip, .sm").forEach((el) =>
        gsap.fromTo(
          el,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.3,
            ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 90%" },
          },
        ),
      );

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const n = { v: 0 };
        gsap.to(n, {
          v: Number(el.dataset.count),
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => (el.textContent = String(Math.round(n.v))),
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });

      gsap.from(".f-word .l", {
        yPercent: 110,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.07,
        scrollTrigger: { trigger: ".f-word", start: "top 95%" },
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return null;
}
