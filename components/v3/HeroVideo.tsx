"use client";

import { useEffect, useRef, useState } from "react";
import { apresChargement } from "@/lib/apres-chargement";

// Vidéo du hero : 19 s, muette, en boucle. L'affiche (en HTML) s'affiche tout de suite ;
// la vidéo (720 px sur ordinateur, 480 px allégée sur mobile) ne se charge
// qu'une fois la page chargée. Avec moins de mouvement, elle reste à l'arrêt.
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [pret, setPret] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 899px)").matches;
    setPaused(reduce);
    // La vidéo n'entre pas en concurrence avec le premier affichage
    return apresChargement(() => setSrc(small ? "/video/hero-480.mp4" : "/video/hero-720.mp4"), { surInteraction: false, delaiMax: 1500, attente: 1200 });
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    if (paused) v.pause();
    else v.play().catch(() => setPaused(true));
  }, [src, paused]);

  return (
    <div className="relative h-full w-full">
      {/* Affiche en HTML : reprend la première image de la vidéo (10:00), sans
          aucun fichier à charger, pour que le premier écran s'affiche tout de suite */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(70%_55%_at_50%_45%,#0E3B2B_0%,#082219_45%,#030806_100%)]"
      >
        <span className="text-[clamp(84px,24vw,104px)] font-extrabold leading-none tracking-[-0.03em] text-[#E8F2EC] [font-stretch:100%] min-[900px]:text-[88px]">10:00</span>
        <span className="mt-5 text-[19px] font-semibold text-[#9DBDAF] min-[900px]:text-[17px]">Il est dix heures.</span>
      </div>
      {src && (
        <video
          ref={ref}
          src={src}
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Vidéo CreaLeads : une demande arrive, elle est triée, puis le rendez-vous est posé"
          className="absolute inset-0 h-full w-full object-cover object-[50%_28%] opacity-0 transition-opacity duration-700 data-[pret=true]:opacity-100 motion-reduce:transition-none min-[900px]:object-center"
          data-pret={pret}
          onPlaying={() => setPret(true)}
          onLoadedData={() => paused && setPret(true)}
        />
      )}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Lire la vidéo" : "Mettre la vidéo en pause"}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-ink/70 text-chalk backdrop-blur-md transition-colors hover:border-resin min-[900px]:h-10 min-[900px]:w-10"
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
