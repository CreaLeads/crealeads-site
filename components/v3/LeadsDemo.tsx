"use client";

import { useEffect, useRef, useState } from "react";

// Reproduction de l'écran « Leads » du tableau de bord CreaLeads, avec des
// données de démonstration (noms, villes et numéros fictifs). Quand la
// section entre à l'écran, une nouvelle demande arrive en tête de liste.

type Row = { quand: string; nom: string; ville: string; projet: string; surface: string; score: number; niveau: "Prioritaire" | "À qualifier" | "Faible"; statut: string };

const NOUVELLE: Row = { quand: "à l'instant", nom: "Julien M.", ville: "Vincennes (94)", projet: "Sol de garage", surface: "140 m²", score: 92, niveau: "Prioritaire", statut: "Nouveau" };

const LIGNES: Row[] = [
  { quand: "il y a 1 h", nom: "Sophie D.", ville: "Versailles (78)", projet: "Pièce de vie", surface: "60 m²", score: 81, niveau: "Prioritaire", statut: "À rappeler" },
  { quand: "il y a 3 h", nom: "Karim B.", ville: "Créteil (94)", projet: "Atelier", surface: "220 m²", score: 74, niveau: "À qualifier", statut: "Contacté" },
  { quand: "hier", nom: "Nathalie R.", ville: "Meaux (77)", projet: "Cuisine", surface: "35 m²", score: 48, niveau: "Faible", statut: "Contacté" },
  { quand: "hier", nom: "Thomas G.", ville: "Cergy (95)", projet: "Entrepôt", surface: "500 m²", score: 88, niveau: "Prioritaire", statut: "Devis envoyé" },
  { quand: "lun.", nom: "Inès L.", ville: "Montreuil (93)", projet: "Local commercial", surface: "90 m²", score: 69, niveau: "À qualifier", statut: "Rendez-vous" },
];

const NIVEAU: Record<Row["niveau"], string> = {
  Prioritaire: "bg-[#E3F7EF] text-[#0F6E50]",
  "À qualifier": "bg-[#FFF2DC] text-[#8A5700]",
  Faible: "bg-[#EEF1F0] text-[#55625C]",
};

// Grille commune à l'en-tête et aux lignes : colonnes ajoutées quand l'écran s'élargit
const COLS =
  "grid items-center gap-x-3 grid-cols-[minmax(0,1fr)_auto_auto] min-[700px]:grid-cols-[76px_minmax(0,1fr)_minmax(0,1fr)_64px_118px] min-[900px]:grid-cols-[76px_minmax(0,1fr)_minmax(0,1.1fr)_64px_118px_96px]";

function Ligne({ r, neuve = false }: { r: Row; neuve?: boolean }) {
  return (
    <div className={`${COLS} border-b border-[#EEF1F0] px-4 py-3 min-[700px]:px-5 ${neuve ? "bg-[#F0FBF6]" : ""}`}>
      <span className="hidden whitespace-nowrap text-[12.5px] text-[#55625C] min-[700px]:block">{r.quand}</span>
      <span className="min-w-0">
        <span className="block truncate text-[13.5px] font-semibold text-[#0F1A16]">{r.nom}</span>
        <span className="block truncate text-[12px] text-[#55625C]">
          {r.ville}
          <span className="min-[700px]:hidden">, {r.projet.toLowerCase()}</span>
        </span>
      </span>
      <span className="hidden truncate text-[13px] text-[#0F1A16] min-[700px]:block">{r.projet}</span>
      <span className="whitespace-nowrap text-[13px] text-[#0F1A16]">{r.surface}</span>
      <span>
        <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[11.5px] font-semibold ${NIVEAU[r.niveau]}`}>
          <span className="hidden min-[400px]:inline">{r.niveau}</span> <span className="tabular-nums">{r.score}</span>
        </span>
      </span>
      <span className="hidden text-[12.5px] text-[#0F1A16] min-[900px]:block">{r.statut}</span>
    </div>
  );
}

export default function LeadsDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [arrivee, setArrivee] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setArrivee(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          window.setTimeout(() => setArrivee(true), 450);
          io.disconnect();
        }
      },
      { threshold: 0.55 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative [perspective:1800px]">
      {/* Notification : la demande vient d'arriver */}
      <div
        aria-live="polite"
        className={`absolute -bottom-6 left-3 z-10 flex items-center gap-3 rounded-2xl border border-line2 bg-ink2/95 px-4 py-3 shadow-2xl backdrop-blur-md transition-all duration-700 ease-out motion-reduce:transition-none min-[900px]:-left-8 ${
          arrivee ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <span className="h-2.5 w-2.5 rounded-full bg-resin shadow-[0_0_0_5px_rgba(47,224,168,0.18)]" />
        <span className="text-[13.5px] leading-tight">
          <span className="block font-semibold text-chalk">Nouvelle demande</span>
          <span className="block text-steel">Sol de garage, 140 m², Vincennes</span>
        </span>
      </div>

      <div
        className={`overflow-hidden rounded-[18px] border border-white/10 bg-white text-[#0F1A16] shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9),0_0_0_1px_rgba(236,242,239,0.06)] transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,0.7,0.3,1)] motion-reduce:transition-none ${
          arrivee ? "[transform:rotateX(0deg)_scale(1)]" : "[transform:rotateX(9deg)_scale(0.96)]"
        }`}
      >
        <div className="flex items-center gap-2 border-b border-[#E8EBE9] bg-[#F7F8F7] px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#DCE1DE]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#DCE1DE]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#DCE1DE]" />
          <span className="ml-3 text-[12px] text-[#55625C]">dashboard.crealeads.fr</span>
          <span className="ml-auto rounded-full bg-[#FFF2DC] px-2.5 py-0.5 text-[11px] font-semibold text-[#8A5700]">Démonstration, données fictives</span>
        </div>
        <div className="flex items-end justify-between gap-4 px-4 pb-3 pt-4 min-[700px]:px-5">
          <div>
            <p className="m-0 text-[20px] font-bold tracking-[-0.02em]">Mes demandes</p>
            <p className="m-0 text-[12.5px] text-[#55625C]">Applicateur résine, Île-de-France</p>
          </div>
          <p className="m-0 text-[12.5px] text-[#55625C]">
            <span className="font-semibold text-[#0F1A16] tabular-nums">{arrivee ? 6 : 5}</span> cette semaine
          </p>
        </div>
        <div role="list" aria-label="Demandes de démonstration">
          <div aria-hidden="true" className={`${COLS} border-y border-[#E8EBE9] bg-[#FBFCFB] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#55625C] min-[700px]:px-5`}>
            <span className="hidden min-[700px]:block">Arrivée</span>
            <span>Contact</span>
            <span className="hidden min-[700px]:block">Projet</span>
            <span>Surface</span>
            <span>Score</span>
            <span className="hidden min-[900px]:block">Statut</span>
          </div>
          {/* La nouvelle demande s'ouvre en tête de liste */}
          <div role="listitem" aria-hidden={!arrivee} className={`grid transition-[grid-template-rows] duration-700 ease-out motion-reduce:transition-none ${arrivee ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
            <div className="overflow-hidden">
              <Ligne r={NOUVELLE} neuve />
            </div>
          </div>
          {LIGNES.map((r) => (
            <div role="listitem" key={r.nom}>
              <Ligne r={r} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
