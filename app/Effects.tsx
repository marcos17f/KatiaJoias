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

    // text roll: duplica o texto do botao (idempotente)
    document.querySelectorAll<HTMLElement>(".pill, .mini, .dk-cta").forEach((b) => {
      const t = [...b.childNodes].find((n) => n.nodeType === 3 && n.textContent?.trim());
      if (!t) return;
      const r = document.createElement("span");
      r.className = "roll";
      r.setAttribute("aria-label", t.textContent!.trim());
      r.innerHTML = `<span aria-hidden="true">${t.textContent}</span><span aria-hidden="true">${t.textContent}</span>`;
      b.replaceChild(r, t);
    });

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover)", () => {
      const offs: (() => void)[] = [];
      document.querySelectorAll<HTMLElement>(".pill, .mini, .dk-cta").forEach((b) => {
        const x = gsap.quickTo(b, "x", { duration: 0.5, ease: "power3.out" });
        const y = gsap.quickTo(b, "y", { duration: 0.5, ease: "power3.out" });
        const move = (ev: MouseEvent) => {
          const r = b.getBoundingClientRect();
          x((ev.clientX - r.left - r.width / 2) * 0.3);
          y((ev.clientY - r.top - r.height / 2) * 0.4);
        };
        const leave = () => (x(0), y(0));
        b.addEventListener("mousemove", move);
        b.addEventListener("mouseleave", leave);
        offs.push(() => (b.removeEventListener("mousemove", move), b.removeEventListener("mouseleave", leave)));
      });
      return () => offs.forEach((f) => f());
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (document.querySelector(".hero")) {
        gsap.from(".hero-word .l", { yPercent: 110, duration: 1.2, ease: "power4.out", stagger: 0.07 });
        gsap.from(".hero-title .ln > span", { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.12, delay: 0.3 });
        gsap.from(".hero-pill, .hero-note, .hero-scroll", { opacity: 0, duration: 1, delay: 1, stagger: 0.1 });
        gsap.from(".hv-l, .hv-r", { y: 60, opacity: 0, duration: 1.2, ease: "power3.out", stagger: 0.15, delay: 0.5 });

        // Vitrine: o cartão central abre até a tela inteira e as fotos laterais saem.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: ".hero", start: "top top", end: "+=170%", pin: true, scrub: 0.8, anticipatePin: 1 },
          })
          .fromTo(
            ".hv-main",
            { clipPath: window.innerWidth <= 900 ? "inset(16% 12% 36% 12% round 18px)" : "inset(18% 30% 22% 30% round 20px)" },
            { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 2 },
            0,
          )
          .fromTo(".hv-main img", { scale: 1.35 }, { scale: 1, duration: 2.2 }, 0)
          .to(".hv-l", { xPercent: -140, rotate: -6, opacity: 0, duration: 1.4 }, 0)
          .to(".hv-r", { xPercent: 140, rotate: 6, opacity: 0, duration: 1.4 }, 0)
          .fromTo(".hero-wash", { opacity: 0.2 }, { opacity: 1, duration: 2 }, 0)
          .to(".hero-title", { yPercent: -18, duration: 2 }, 0)
          .to(".hero-word", { yPercent: -10, duration: 2 }, 0);
      }

      gsap.to(".faixa-track", { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
      gsap.utils.toArray<HTMLElement>(".peca-media img, .peca-media video").forEach((el) =>
        gsap.fromTo(el, { yPercent: -7, scale: 1.14 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }),
      );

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

      gsap.utils.toArray<HTMLElement>(".peca-media, .tr-strip, .sm, .katia-main, .katia-sec").forEach((el) =>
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
