// Langues du site : le français est servi sans préfixe (crealeads.fr/offre),
// l'anglais sous /en avec des adresses traduites (crealeads.fr/en/offer).
// En interne, chaque page vit dans app/(site)/[locale]/<cle>.

export const LOCALES = ["fr", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "fr";

export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);

// Clé interne de page → segment d'adresse par langue
export const PAGES = {
  accueil: { fr: "", en: "" },
  offre: { fr: "offre", en: "offer" },
  methode: { fr: "methode", en: "method" },
  resultats: { fr: "resultats", en: "results" },
  contact: { fr: "contact", en: "contact" },
} as const;
export type PageKey = keyof typeof PAGES;

// Adresse publique d'une page dans une langue, avec ancre facultative
export function chemin(locale: Locale, page: PageKey, ancre?: string) {
  const seg = PAGES[page][locale];
  const base = locale === DEFAULT_LOCALE ? `/${seg}` : `/en${seg ? `/${seg}` : ""}`;
  return `${base === "/" ? "/" : base.replace(/\/$/, "")}${ancre ? `#${ancre}` : ""}`;
}

// Segment public anglais → clé interne (pour le middleware)
export function cleDepuisSegment(locale: Locale, segment: string): PageKey | null {
  for (const [cle, v] of Object.entries(PAGES)) if (v[locale] === segment) return cle as PageKey;
  return null;
}

// Segment interne (dossier) d'une clé : le nom français
export const dossier = (cle: PageKey) => PAGES[cle].fr;
