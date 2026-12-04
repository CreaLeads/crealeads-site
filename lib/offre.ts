// Offre CreaLeads — décembre 2026. Tout ce qui est chiffré sur le site vient d'ici.
// Chaque chiffre « preuve » vient des données réelles de SurfaceBéton (base Supabase,
// campagnes Meta août → novembre 2026) : ne rien ajouter qui ne soit pas vérifié.

export const OFFRE = {
  prixMensuel: 1000, // € / mois
  fraisMiseEnRoute: 0,
  engagementMois: 3,
  garantieLeadsParMois: 15,
  budgetPubMinimum: 1000, // € / mois, payé par le client directement à Meta — À CONFIRMER par Enzo
  metier: "applicateurs de résine de sol",
  zone: "Île-de-France",
};

// Preuve : SurfaceBéton, l'entreprise de résine d'Enzo et de son père.
export const PREUVE = {
  periode: "août → novembre 2026",
  demandes: 164,
  coutParDemande: "10,70 €",
  chantiersSignes: 4,
  plusGrosChantier: "63 560 € HT",
};

// Téléphone affiché : uniquement s'il est fourni par variable d'environnement
// (jamais de numéro personnel en dur).
export const TELEPHONE = process.env.NEXT_PUBLIC_TELEPHONE_PRO || "";
export const TELEPHONE_LIEN = TELEPHONE.replace(/[^\d+]/g, "").replace(/^0/, "+33");

export const euros = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f")} €`;
