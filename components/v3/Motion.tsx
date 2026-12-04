"use client";

import { useEffect } from "react";
import { apresChargement } from "@/lib/apres-chargement";

// Moteur d'animation de la page : défilement doux (Lenis), apparitions au scroll,
// reflet de résine lié au scroll, section épinglée, lumière des boutons.
// GSAP et Lenis sont chargés une fois la page chargée (ou dès la première
// interaction), hors du chemin critique, et rien ne tourne si l'utilisateur a
// demandé moins de mouvement.
export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Lumière des boutons : suit le pointeur (léger, sans bibliothèque)
    const onMove = (e: PointerEvent) => {
      const b = (e.target as HTMLElement | null)?.closest<HTMLElement>(".btn");
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.style.setProperty("--mx", `${e.clientX - r.left}px`);
      b.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    if (reduce.matches) {
      document.documentElement.classList.remove("motion");
      return () => window.removeEventListener("pointermove", onMove);
    }

    let cleanup = () => {};
    let cancelled = false;

    const demarrer = async () => {
      let libs;
      try {
        libs = await Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis")]);
      } catch {
        // Chargement impossible : on montre tout, sans animation
        document.documentElement.classList.remove("motion");
        return;
      }
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = libs;
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({ lerp: 0.11 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Les ancres internes passent par Lenis pour rester douces
      const onClick = (e: MouseEvent) => {
        const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="/#"], a[href^="#"]');
        if (!a || window.location.pathname !== "/") return;
        const id = a.getAttribute("href")!.split("#")[1];
        const el = id ? document.getElementById(id) : null;
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: -76 });
        history.replaceState(null, "", `#${id}`);
      };
      document.addEventListener("click", onClick);

      const ctx = gsap.context(() => {
        // Apparitions au scroll, une seule fois
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true }),
        });

        // Reflet de la résine : glisse sur la surface pendant le défilement
        gsap.utils.toArray<HTMLElement>(".resin-sheen").forEach((el) => {
          gsap.fromTo(
            el,
            { "--sheen": "-180px" },
            {
              "--sheen": "260px",
              ease: "none",
              scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: 0.6 },
            }
          );
        });

        // Section épinglée : la page est tenue le temps que la demande arrive (ordinateur seulement)
        ScrollTrigger.matchMedia({
          "(min-width: 900px)": () => {
            const pin = document.querySelector<HTMLElement>("[data-pin]");
            if (pin) ScrollTrigger.create({ trigger: pin, start: "top 12%", end: "+=380", pin: true });
          },
        });
      });

      cleanup = () => {
        ctx.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
        document.removeEventListener("click", onClick);
      };
    };
    const annuler = apresChargement(demarrer, { delaiMax: 2000, attente: 800 });

    return () => {
      cancelled = true;
      annuler();
      cleanup();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return null;
}
