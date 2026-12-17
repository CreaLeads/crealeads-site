// Offre CreaLeads — décembre 2026. Tout ce qui est chiffré sur le site vient d'ici.
// Chaque chiffre « preuve » vient des données réelles de Surface Béton (base Supabase,
// campagnes Meta d'août à novembre 2026) : ne rien ajouter qui ne soit pas vérifié.

export const OFFRE = {
  prixMensuel: 1000, // € HT / mois
  fraisSetup: 0,
  engagement: false, // résiliable chaque mois
  garantieDemandes: 15, // demandes qualifiées le premier mois, sinon premier mois remboursé
  delaiRappelHeures: 24, // condition de la garantie : rappel des leads signalés via l'app
  cible: "artisans du BTP et PME du bâtiment",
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

// Aucun numéro de téléphone sur le site (règle de décembre 2026).

// 63560 → « 63 560 » (espace fine insécable)
export const milliers = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
export const euros = (n: number) => `${milliers(n)} €`;
