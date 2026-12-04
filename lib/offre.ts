// Offre CreaLeads — décembre 2026. Tout ce qui est chiffré sur le site vient d'ici.
// Chaque chiffre « preuve » vient des données réelles de Surface Béton (base Supabase,
// campagnes Meta d'août à novembre 2026) : ne rien ajouter qui ne soit pas vérifié.

export const OFFRE = {
  prixMensuel: 1000, // € / mois
  fraisMiseEnRoute: 0,
  engagementMois: 3,
  garantieDemandesParMois: 15,
  metier: "applicateurs de résine de sol",
  zone: "Île-de-France",
};

// Une demande compte dans la garantie si elle remplit ces quatre conditions
export const DEMANDE_QUALIFIEE = [
  "Le numéro de téléphone répond.",
  "L'adresse du chantier est dans votre zone.",
  "Le projet démarre dans les 3 mois.",
  "La surface ou le budget est renseigné.",
];

// Preuve : Surface Béton, notre propre entreprise de résine
export const PREUVE = {
  periode: "d'août à novembre 2026",
  demandes: 164,
  coutParDemande: 10.7, // € de publicité par demande
  chantiersSignes: 4,
  plusGrosChantier: 63560, // € HT, depuis une demande Facebook
};

export const CAL_URL = "https://cal.eu/enzo-crealeads/20min";

// Téléphone affiché : uniquement s'il est fourni par variable d'environnement
// (jamais de numéro en dur).
export const TELEPHONE = process.env.NEXT_PUBLIC_TELEPHONE_PRO || "";
export const TELEPHONE_LIEN = TELEPHONE.replace(/[^\d+]/g, "").replace(/^0/, "+33");

// 63560 → « 63 560 » (espace fine insécable)
export const milliers = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
export const euros = (n: number) => `${milliers(n)} €`;
