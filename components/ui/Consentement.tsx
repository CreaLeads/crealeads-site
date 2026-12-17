"use client";

import { useEffect, useState } from "react";
import { apresChargement } from "@/lib/apres-chargement";
import { EVT_CONSENTEMENT, EVT_GERER, PIXEL_ID, chargerPixel, enregistrerChoix, lireChoix, type Choix } from "@/lib/meta-client";

// Bandeau de consentement (CNIL) : accepter et refuser ont le même poids,
// rien n'est déposé avant le choix. Le pixel Meta ne se charge qu'après
// acceptation. Le lien « Gérer les cookies » du pied de page rouvre le bandeau.
export default function Consentement() {
  const [ouvert, setOuvert] = useState(false);

  useEffect(() => {
    // Sans pixel configuré, il n'y a rien à demander
    if (!PIXEL_ID) return;
    const choix = lireChoix();
    if (choix === "accepte") return apresChargement(chargerPixel, { surInteraction: false });
    if (!choix) setOuvert(true);
  }, []);

  useEffect(() => {
    const gerer = () => setOuvert(true);
    const surChoix = (e: Event) => {
      if ((e as CustomEvent<Choix>).detail === "accepte") chargerPixel();
    };
    window.addEventListener(EVT_GERER, gerer);
    window.addEventListener(EVT_CONSENTEMENT, surChoix);
    return () => {
      window.removeEventListener(EVT_GERER, gerer);
      window.removeEventListener(EVT_CONSENTEMENT, surChoix);
    };
  }, []);

  if (!ouvert) return null;

  const choisir = (c: Choix) => {
    enregistrerChoix(c);
    setOuvert(false);
    // Un refus après une acceptation : on recharge pour retirer le pixel de la page
    if (c === "refuse" && window.fbq) window.location.reload();
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="consentement-titre"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-[560px] rounded-carte border border-filet bg-white/95 p-5 shadow-flottante backdrop-blur-xl min-[900px]:inset-x-auto min-[900px]:bottom-6 min-[900px]:left-6"
    >
      <p id="consentement-titre" className="m-0 text-[16px] font-semibold text-encre">
        Mesurer nos publicités ?
      </p>
      <p className="mt-2 text-[14.5px] leading-relaxed text-gris">
        Avec votre accord, on utilise le pixel Meta pour savoir quelles publicités Facebook amènent des visites et des demandes. Rien n&apos;est envoyé sans votre accord.{" "}
        <a href="/politique-de-confidentialite" className="text-encre underline underline-offset-2">
          En savoir plus
        </a>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" onClick={() => choisir("refuse")} className="bouton bouton-secondaire !min-h-[46px] !px-4 !text-[15px]">
          Refuser
        </button>
        <button type="button" onClick={() => choisir("accepte")} className="bouton bouton-secondaire !min-h-[46px] !px-4 !text-[15px]">
          Accepter
        </button>
      </div>
    </div>
  );
}

// Lien du pied de page pour revenir sur son choix
export function GererCookies() {
  if (!PIXEL_ID) return null;
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(EVT_GERER))}
      className="cursor-pointer border-0 bg-transparent p-0 text-[15px] text-sur-sombre hover:text-white"
    >
      Gérer les cookies
    </button>
  );
}
