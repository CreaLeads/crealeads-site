// Contenu du questionnaire de l'accueil, partagé entre le composant client
// (affichage, lecture du résultat) et la route /api/lead (validation, email).
// Les textes sont ceux de la maquette validée : ne pas les réécrire.

// Signale au bandeau persistant que la lecture est prête (ou remise à zéro)
export const LECTURE_EVENT = "cl:lecture";

export type Metier = "resine" | "sdb" | "toiture" | "agencement" | "autre";
export type Zone = "ville" | "dept" | "multi" | "region";
export type Capacite = "1" | "2" | "3" | "4";

export const METIERS: { v: Metier; label: string }[] = [
  { v: "resine", label: "Résine, béton ciré, sol technique" },
  { v: "sdb", label: "Salle de bain, plomberie, rénovation intérieure" },
  { v: "toiture", label: "Toiture, isolation, ravalement" },
  { v: "agencement", label: "Menuiserie, cuisine, agencement" },
  { v: "autre", label: "Autre corps d'état" },
];

export const ZONES: { v: Zone; label: string }[] = [
  { v: "ville", label: "Ma ville et ce qui est autour" },
  { v: "dept", label: "Mon département" },
  { v: "multi", label: "Deux ou trois départements" },
  { v: "region", label: "Toute la région, je roule" },
];

export const CAPACITES: { v: Capacite; label: string }[] = [
  { v: "1", label: "1 à 3 — je suis seul ou presque" },
  { v: "2", label: "4 à 8 — une équipe qui tourne" },
  { v: "3", label: "9 à 15 — plusieurs équipes" },
  { v: "4", label: "Plus de 15 — j'ai surtout un problème de volume" },
];

// Lecture de la situation selon le métier (data = campagnes déjà en cours)
export const M: Record<Metier, { n: string; data: boolean; t: string }> = {
  resine: {
    n: "résine et sol technique",
    data: true,
    t: "C'est exactement mon métier. Les campagnes que je fais tourner sur Surface Béton sont sur ce créneau, je connais le coût d'une demande et les surfaces qui sortent.",
  },
  sdb: {
    n: "salle de bain et rénovation intérieure",
    data: false,
    t: "Un client équipé démarre sur ce créneau. La demande existe et le volume est là, mais la concurrence publicitaire est plus dure que sur la résine : l'audit sert à voir à quel prix on obtient une demande chez vous.",
  },
  toiture: {
    n: "toiture, isolation et ravalement",
    data: false,
    t: "Créneau très travaillé par les gros acteurs de la rénovation énergétique. C'est faisable, mais la demande coûte plus cher et le tri compte double — c'est précisément ce que la plateforme fait.",
  },
  agencement: {
    n: "menuiserie et agencement",
    data: false,
    t: "Panier plus élevé, cycle plus long : moins de demandes, mais chacune pèse plus lourd. Le suivi et les relances sont ici plus déterminants que le volume.",
  },
  autre: {
    n: "votre corps d'état",
    data: false,
    t: "Je n'ai pas encore de campagne qui tourne sur votre métier. Ça ne veut pas dire non, ça veut dire qu'on commence par l'audit et que je vous donne un chiffre honnête, pas un chiffre rassurant.",
  },
};

export const Z: Record<Zone, string> = {
  ville: "Une seule ville, c'est l'audience la plus étroite : la demande y coûte plus cher et le volume plafonne vite. On regarde si votre zone est assez peuplée pour tenir une campagne, sinon on l'élargit un peu.",
  dept: "Un département, c'est le format qui marche le mieux : assez de monde pour que les coûts restent sains, assez resserré pour que vous puissiez vous déplacer.",
  multi: "Deux ou trois départements donnent de la marge pour ajuster : on peut concentrer le budget là où la demande sort le mieux et couper le reste.",
  region: "À l'échelle d'une région, le risque n'est plus le volume mais le temps de route. On segmente par zone pour que vous ne couriez pas 90 km pour un chantier de 40 m².",
};

export const C: Record<Capacite, { t: string; b: string }> = {
  "1": { t: "1 à 3 chantiers par mois", b: "On démarre sur un petit budget quotidien. L'objectif est un flux régulier que vous arrivez à rappeler le jour même, pas une vague de demandes qui refroidissent." },
  "2": { t: "4 à 8 chantiers par mois", b: "C'est le volume pour lequel la plateforme a été construite : assez de demandes pour que le tri, les notes et les relances changent vraiment quelque chose." },
  "3": { t: "9 à 15 chantiers par mois", b: "À ce rythme, le goulot n'est plus la demande mais le devis. L'assistant et les relances automatiques sont ce qui vous fera gagner le plus de temps." },
  "4": { t: "Plus de 15 chantiers par mois", b: "Votre sujet est le volume, et à ce niveau une seule campagne ne suffit pas : il faut plusieurs angles en parallèle et un budget en conséquence. À voir ensemble si c'est réaliste sur votre zone." },
};

export const NEXT_STEP =
  "Prochaine étape : un appel d'une heure pour l'audit. Je regarde votre zone sur la plateforme publicitaire pendant qu'on se parle et je vous donne le coût d'une demande chez vous. Si ce n'est pas tenable, je vous le dis à ce moment-là.";

// Format de téléphone français (fixe ou mobile, +33 ou 0)
export const PHONE_RE = /^(?:\+33[\s.-]?|0)[1-9](?:[\s.-]?\d{2}){4}$/;

export const isMetier = (v: unknown): v is Metier => METIERS.some((m) => m.v === v);
export const isZone = (v: unknown): v is Zone => ZONES.some((z) => z.v === v);
export const isCapacite = (v: unknown): v is Capacite => CAPACITES.some((c) => c.v === v);
