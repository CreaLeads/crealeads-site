// Constantes partagées du site (crealeads.fr redirige vers www.crealeads.fr).
export const SITE_URL = "https://www.crealeads.fr";
export const BRAND = "CreaLeads";

// Aucun numéro de téléphone en dur : il vient de NEXT_PUBLIC_TELEPHONE_PRO
// (voir lib/offre.ts). Vide tant que la variable n'est pas définie.
export const CONTACT = {
  email: "contact.crealeads@gmail.com",
};

// Informations légales (entreprise individuelle)
export const LEGAL = {
  name: "Enzo Wagner — CreaLeads",
  form: "Entreprise individuelle",
  address: "60 rue François Ier, 75008 Paris",
  siren: "941 907 347",
  naf: "7311Z (Activités des agences de publicité)",
  vat: "FR18941907347",
  vatNote: "TVA non applicable, art. 293 B du CGI",
  director: "Enzo Wagner",
};

export const AUTHOR = {
  name: "Enzo Wagner",
  role: "Fondateur de CreaLeads, dirigeant de Surface Béton",
  url: "https://www.linkedin.com/in/enzo-wagner",
};
