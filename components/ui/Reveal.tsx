"use client";

import { useEffect } from "react";

// Micro-transitions au scroll : chaque élément [data-reveal] apparaît en
// fondu quand il entre à l'écran, une fois. Sans bibliothèque. L'état caché
// n'existe que si la classe `mouvement` a été posée avant l'affichage
// (moins de mouvement demandé → rien n'est caché).
export default function Reveal() {
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("mouvement")) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.visible)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const delai = Number(el.dataset.reveal || 0);
          window.setTimeout(() => el.classList.add("visible"), delai);
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return null;
}
