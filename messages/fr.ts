// Textes du site en français. Toute phrase affichée vient d'ici (ou de messages/en.ts).
// Règle : aucun numéro de téléphone, aucun nom, logo ou témoignage de client tiers.

export const fr = {
  meta: {
    accueil: {
      title: "CreaLeads — Des clients qui viennent. Du temps qui revient.",
      description:
        "Agence d'acquisition pour les artisans du BTP en Île-de-France : pub Meta pilotée, chaque lead recontacté en quelques minutes et le rendez-vous posé dans votre agenda. 1 000 €/mois, sans frais de setup.",
    },
    offre: { title: "L'offre", description: "Un agenda rempli de rendez-vous avec des clients prêts à signer, sans toucher à la pub. 1 000 €/mois, sans frais de setup, garanti le premier mois." },
    methode: { title: "La méthode", description: "La machine CreaLeads étape par étape : de la pub Meta au chantier, avec une réponse à chaque lead en quelques minutes." },
    resultats: { title: "Résultats", description: "Les résultats de CreaLeads pour les artisans et PME du BTP, et le cas SurfaceBéton, notre labo terrain." },
    contact: { title: "Contact", description: "Réservez 20 minutes avec CreaLeads ou laissez-nous vos coordonnées : on regarde ce qu'on peut faire pour votre métier et votre zone." },
  },
  commun: {
    reserver: "Réserver 20 min",
    reserverCourt: "Réserver",
    voirOffre: "Voir l'offre",
    espaceClient: "Espace client",
    menu: "Menu",
    fermer: "Fermer",
    langue: "Langue",
    autreLangue: { code: "EN", label: "English" },
    lienEvitement: "Aller au contenu",
    exemple: "Exemple",
    enPreparation: "Cette page arrive très bientôt.",
    retourAccueil: "Retour à l'accueil",
  },
  nav: {
    offre: "L'offre",
    methode: "Méthode",
    resultats: "Résultats",
    contact: "Contact",
  },
  pied: {
    baseline: "Des clients qui viennent. Du temps qui revient.",
    description: "Agence d'acquisition pour les artisans du BTP et les PME du bâtiment en Île-de-France.",
    pages: "Pages",
    legal: "Informations",
    mentions: "Mentions légales",
    confidentialite: "Confidentialité",
    cgv: "CGV",
    ecrire: "Nous écrire",
    droits: "Tous droits réservés.",
  },
  accueil: {
    hero: {
      surtitre: "Acquisition clients pour les artisans du BTP en Île-de-France",
      titre: ["On remplit votre agenda.", "Vous remplissez vos chantiers."],
      baseline: "Des clients qui viennent. Du temps qui revient.",
      texte:
        "On pilote votre pub, on répond à chaque lead en quelques minutes et le rendez-vous tombe dans votre agenda. Vous, vous restez sur le chantier.",
      carte: {
        titre: "Nouveau lead",
        quand: "il y a 2 min",
        nom: "Karim B.",
        projet: "Rénovation salle de bain, Vincennes",
        etapes: ["Message envoyé en 2 min", "Créneau choisi par le client", "RDV posé : mardi 14 h"],
        agenda: "Agenda",
      },
    },
    preuves: [
      { valeur: "+20", texte: "artisans & PME accompagnés" },
      { valeur: "+50 000 €", texte: "de budget pub géré" },
      { valeur: "x3", texte: "sur les RDV bookés de nos clients" },
    ],
    poles: {
      surtitre: "Quatre pôles, une machine",
      titre: "Ce qui tourne pour vous, pendant que vous êtes sur le chantier.",
      vedette: "Au cœur du système",
      support: "En renfort",
      items: [
        { nom: "Acquisition", texte: "La pub Meta pilotée pour faire venir des demandes de votre zone et de votre métier.", vedette: true },
        { nom: "CreaFlow", tag: "IA", texte: "Chaque lead recontacté en quelques minutes, qualifié, et le rendez-vous posé dans votre agenda.", vedette: true },
        { nom: "CreaMotion", texte: "Les créas vidéo qui arrêtent le scroll, quand il en faut.", vedette: false },
        { nom: "CreaWeb", texte: "La landing page qui transforme le clic en demande.", vedette: false },
      ],
    },
    offre: {
      surtitre: "L'offre",
      titre: "Un agenda rempli, sans toucher à la pub.",
      prix: "1 000 €",
      parMois: "/ mois",
      sansSetup: "Sans frais de setup.",
      inclus: [
        "Pub Meta pilotée",
        "L'app CreaLeads : leads en temps réel et agenda intégré",
        "Chaque lead recontacté et qualifié en quelques minutes",
        "Le créneau posé dans votre agenda",
        "Landing et créas vidéo quand il en faut",
      ],
      lien: "Voir l'offre en détail",
    },
    labo: {
      surtitre: "Notre labo terrain",
      titre: "SurfaceBéton : là où le système est testé en vrai.",
      texte:
        "SurfaceBéton, c'est notre propre entreprise de résine en Île-de-France. Chaque réglage passe d'abord par elle, sur de vrais chantiers, avant d'arriver chez vous.",
      periode: "D'août à novembre 2026",
      chiffres: [
        { valeur: "164", texte: "demandes reçues" },
        { valeur: "10,70 €", texte: "de pub par demande" },
        { valeur: "63 560 €", texte: "HT, le plus gros chantier signé" },
      ],
    },
    garantie: {
      surtitre: "La garantie",
      titre: "15 demandes qualifiées le premier mois, ou il est intégralement remboursé.",
      condition: "Une seule condition : rappeler sous 24 h, depuis l'app, les leads que le système vous signale.",
      rarete: "Un seul artisan par métier et par zone.",
    },
    faq: {
      surtitre: "Questions",
      titre: "Ce qu'on nous demande le plus.",
      items: [
        {
          q: "Qui répond aux clients ?",
          r: "Le système d'abord : chaque nouveau lead reçoit un message en quelques minutes avec un lien pour choisir son créneau. S'il ne répond pas, une relance part, puis l'app vous signale qu'il faut l'appeler.",
        },
        {
          q: "C'est quoi, l'app CreaLeads ?",
          r: "Votre espace sur téléphone : les leads arrivent en temps réel, les rendez-vous tombent dans l'agenda intégré, et vous voyez tout de suite qui rappeler.",
        },
        {
          q: "Comment marche la garantie ?",
          r: "Si vous n'avez pas 15 demandes qualifiées le premier mois, ce mois vous est intégralement remboursé. Seule condition : rappeler sous 24 h, via l'app, les leads que le système vous signale.",
        },
        { q: "Vous travaillez avec mon concurrent ?", r: "Non. On prend un seul artisan par métier et par zone." },
        { q: "Pour quels métiers ?", r: "Les artisans du BTP et les PME du bâtiment, en Île-de-France." },
      ],
    },
    final: {
      titre: "Votre agenda, rempli. Votre temps, rendu.",
      texte: "20 minutes pour regarder votre métier, votre zone, et ce qu'on peut faire tourner pour vous.",
    },
  },
};

export type Messages = typeof fr;
