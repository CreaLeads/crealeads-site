// Consentement et pixel Meta, côté navigateur.
// Rien n'est chargé ni envoyé à Meta tant que le visiteur n'a pas accepté.

export type Choix = "accepte" | "refuse";

const CLE = "cl_consentement_v1";
export const EVT_CONSENTEMENT = "cl:consentement";
export const EVT_GERER = "cl:gerer-cookies";
export const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";

export function lireChoix(): Choix | null {
  try {
    const v = window.localStorage.getItem(CLE);
    return v === "accepte" || v === "refuse" ? v : null;
  } catch {
    return null;
  }
}

export function enregistrerChoix(c: Choix) {
  try {
    window.localStorage.setItem(CLE, c);
  } catch {
    /* stockage indisponible : le choix vaut pour cette page seulement */
  }
  window.dispatchEvent(new CustomEvent<Choix>(EVT_CONSENTEMENT, { detail: c }));
}

export const consentementDonne = () => lireChoix() === "accepte";

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue: unknown[]; loaded: boolean; version: string; push: unknown };
declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

// Code officiel du pixel Meta, chargé à la demande
export function chargerPixel() {
  if (!PIXEL_ID || window.fbq) return;
  const n = function (...args: unknown[]) {
    if (n.callMethod) n.callMethod(...args);
    else n.queue.push(args);
  } as Fbq;
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];
  window.fbq = n;
  window._fbq = n;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/fr_FR/fbevents.js";
  document.head.appendChild(s);
  n("init", PIXEL_ID);
  n("track", "PageView");
}

// Identifiant partagé entre le pixel et l'API Conversions (dédoublonnage)
export const nouvelId = (prefixe: string) => `${prefixe}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

export function suivre(evenement: "Lead" | "Schedule", eventId: string, params: Record<string, unknown> = {}) {
  if (!consentementDonne() || !window.fbq) return;
  window.fbq("track", evenement, params, { eventID: eventId });
}
