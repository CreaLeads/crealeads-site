"use client";

import { useEffect, useRef, useState } from "react";

const fmt = (n: number, decimals: number) =>
  new Intl.NumberFormat("fr-FR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(n);

// Chiffre qui monte de 0 à sa valeur quand il entre à l'écran.
// Le serveur rend la valeur finale : sans JavaScript ou avec moins de
// mouvement, on lit directement le bon chiffre.
export default function Counter({ value, decimals = 0, suffix = "", duration = 1600 }: { value: number; decimals?: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Déjà visible au chargement : on ne rejoue rien
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;

    setShown(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min((t - t0) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 4);
          setShown(value * eased);
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <span ref={ref}>
      <span className="sr-only">
        {fmt(value, decimals)}
        {suffix}
      </span>
      <span aria-hidden="true">
        {fmt(shown, decimals)}
        {suffix}
      </span>
    </span>
  );
}
