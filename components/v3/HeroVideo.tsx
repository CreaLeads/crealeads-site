"use client";

import { useEffect, useRef, useState } from "react";

// Vidéo du hero : 19 s, muette, en boucle. L'affiche s'affiche tout de suite ;
// la vidéo (720 px sur ordinateur, 480 px allégée sur mobile) ne se charge
// qu'après l'affichage. Avec moins de mouvement, elle reste à l'arrêt.
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 899px)").matches;
    setPaused(reduce);
    const load = () => setSrc(small ? "/video/hero-480.mp4" : "/video/hero-720.mp4");
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(load, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = window.setTimeout(load, 300);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    if (paused) v.pause();
    else v.play().catch(() => setPaused(true));
  }, [src, paused]);

  return (
    <div className="relative h-full w-full">
      <picture>
        <source media="(max-width: 899px)" srcSet="/video/hero-poster-480.webp" />
        {/* eslint-disable-next-line @next/next/no-img-element -- affiche statique déjà optimisée */}
        <img
          src="/video/hero-poster.webp"
          alt=""
          width={720}
          height={1280}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[50%_28%] min-[900px]:object-center"
        />
      </picture>
      {src && (
        <video
          ref={ref}
          src={src}
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Vidéo CreaLeads : une demande arrive, elle est triée, puis le rendez-vous est posé"
          className="absolute inset-0 h-full w-full object-cover object-[50%_28%] min-[900px]:object-center"
        />
      )}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Lire la vidéo" : "Mettre la vidéo en pause"}
        className="absolute bottom-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-ink/70 text-chalk backdrop-blur-md transition-colors hover:border-resin min-[900px]:bottom-auto min-[900px]:right-4 min-[900px]:top-4 min-[900px]:h-10 min-[900px]:w-10"
      >
        {paused ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5v14l12-7z" /></svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
        )}
      </button>
    </div>
  );
}
