// Logo CreaLeads : wordmark « crealeads. » en Syne 800, point final turquoise.
// Variantes : "sombre" (texte encre, pour fond clair), "clair" (texte blanc,
// pour fond sombre), "mono" (tout en encre). Le symbole « c » + point sert de
// favicon et d'icône d'app.
const FICHIERS = {
  sombre: "/brand/wordmark_dark.svg",
  clair: "/brand/wordmark_light.svg",
  mono: "/brand/wordmark_mono.svg",
} as const;

// Rapport du wordmark (viewBox 8331 × 760)
const RATIO = 8331 / 760;

export function Wordmark({ variante = "sombre", hauteur = 22, className = "" }: { variante?: keyof typeof FICHIERS; hauteur?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG vectoriel, pas d'optimisation d'image utile
    <img src={FICHIERS[variante]} alt="crealeads." width={Math.round(hauteur * RATIO)} height={hauteur} className={className} />
  );
}

export function Symbole({ taille = 32, tuile = true, className = "" }: { taille?: number; tuile?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG vectoriel
    <img src={tuile ? "/brand/mark.svg" : "/brand/mark_light.svg"} alt="" width={taille} height={taille} className={className} />
  );
}
