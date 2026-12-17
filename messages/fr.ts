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
      sansSetup: "Sans frais de setup, sans engagement.",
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
  pageOffre: {
    surtitre: "L'offre",
    titre: "Un agenda rempli de rendez-vous avec des clients prêts à signer.",
    sousTitre: "Sans toucher à la pub.",
    texte: "On fait tourner toute la machine : la pub, la réponse à chaque lead, la prise de rendez-vous. Vous, vous recevez des créneaux dans votre agenda.",
    stack: {
      surtitre: "Ce qui est inclus",
      titre: "Tout ce qu'il faut entre la pub et le rendez-vous.",
      items: [
        { titre: "Pub Meta pilotée", texte: "Ciblage par métier et par zone, créas, réglages, optimisation chaque semaine. Vous ne touchez jamais au gestionnaire de pub." },
        { titre: "L'app CreaLeads", texte: "Vos leads arrivent en temps réel sur votre téléphone, avec un agenda intégré. Tout est au même endroit." },
        { titre: "Chaque lead recontacté en quelques minutes", texte: "Un message part automatiquement dès qu'une demande arrive, et le lead est qualifié avant d'arriver chez vous." },
        { titre: "Le créneau posé dans votre agenda", texte: "Le client choisit son créneau, il tombe dans l'agenda de l'app. Celui qui ne répond pas vous est signalé pour un rappel direct." },
        { titre: "Landing et créas vidéo", texte: "Une page dédiée et des vidéos qui arrêtent le scroll, quand il en faut." },
      ],
    },
    prix: {
      surtitre: "Le prix",
      titre: "Un seul prix. Tout compris.",
      montant: "1 000 €",
      parMois: "/ mois",
      points: ["Sans frais de setup", "Sans engagement", "Tout le système ci-dessus, inclus"],
      budget: "Le budget publicitaire est en plus, payé directement à Meta depuis votre compte. Vous le voyez et vous gardez la main dessus.",
    },
    garantie: {
      surtitre: "La garantie",
      titre: "15 demandes qualifiées le premier mois, ou il est intégralement remboursé.",
      condition: "La condition : rappeler sous 24 h, depuis l'app, les leads que le système vous signale.",
      definitionTitre: "Une demande est qualifiée quand :",
      definition: [
        "le numéro de téléphone répond ;",
        "l'adresse du chantier est dans votre zone ;",
        "le projet démarre dans les 3 mois ;",
        "la surface ou le budget est renseigné.",
      ],
    },
    rarete: {
      titre: "Un seul artisan par métier et par zone.",
      texte: "Si votre concurrent direct travaille déjà avec nous sur votre secteur, on ne vous prendra pas. Réservez 20 minutes pour vérifier si votre zone est libre.",
    },
    faq: {
      surtitre: "Questions sur l'offre",
      titre: "Avant de réserver.",
      items: [
        { q: "Le budget pub est-il compris ?", r: "Non. Vous le payez directement à Meta, depuis votre propre compte : on ne touche pas à cet argent. Le montant se règle avec vous selon votre zone et le nombre de chantiers que vous pouvez prendre." },
        { q: "Il y a un engagement ?", r: "Non. L'abonnement se résilie à tout moment par e-mail, avec effet à la fin du mois en cours." },
        { q: "Que se passe-t-il si je n'ai pas 15 demandes qualifiées le premier mois ?", r: "Le premier mois vous est intégralement remboursé, à condition d'avoir rappelé sous 24 h, depuis l'app, les leads que le système vous a signalés." },
      ],
    },
  },
  pageMethode: {
    surtitre: "La méthode",
    titre: "Une machine qui transforme un clic en rendez-vous.",
    texte: "De la pub au chantier, chaque étape est prise en charge. Vous n'intervenez qu'à la fin : quand le client vous attend.",
    etapes: {
      surtitre: "Étape par étape",
      titre: "Ce qui se passe entre la pub et le chantier.",
      vous: "Votre part",
      nous: "La machine",
      items: [
        { titre: "La pub tourne", texte: "Votre campagne Meta est diffusée aux bonnes personnes : votre métier, votre zone.", vous: false },
        { titre: "Le lead arrive dans l'app", texte: "Nom, ville, projet : la demande s'affiche en temps réel sur votre téléphone.", vous: false },
        { titre: "Un message part en quelques minutes", texte: "Le lead reçoit un message avec un lien pour réserver, pendant qu'il pense encore à son projet.", vous: false },
        { titre: "Il choisit son créneau", texte: "Le rendez-vous tombe directement dans l'agenda de l'app. Rien à ressaisir.", vous: false },
        { titre: "S'il ne répond pas", texte: "Une relance part automatiquement. Toujours rien ? L'app vous notifie pour l'appeler vous-même.", vous: false, branche: true },
        { titre: "Le rendez-vous", texte: "Vous arrivez chez un client qui vous attend, avec son projet sous les yeux.", vous: true },
        { titre: "Le chantier", texte: "Vous chiffrez, vous signez. Ça, c'est votre métier.", vous: true },
      ],
    },
    vitesse: {
      surtitre: "Le vrai levier",
      titre: "La vitesse de réponse fait le rendez-vous.",
      texte: "Quelqu'un qui demande un devis contacte souvent plusieurs artisans. Celui qui répond le premier lui parle pendant qu'il est encore décidé. Les autres rappellent un client qui a déjà choisi. C'est pour ça que chaque lead reçoit un message en quelques minutes, même quand vous êtes sur un toit.",
      sans: { titre: "Sans système", points: ["La demande attend que vous la voyiez", "Vous rappelez le soir ou le lendemain", "Le client a déjà parlé à quelqu'un d'autre"] },
      avec: { titre: "Avec CreaLeads", points: ["Message envoyé en quelques minutes", "Le client réserve lui-même son créneau", "Vous ne rappelez que ceux qui n'ont pas répondu"] },
    },
    poles: {
      surtitre: "Les quatre pôles",
      titre: "Qui fait quoi dans la machine.",
      items: [
        { nom: "Acquisition", role: "Faire venir les demandes", points: ["Campagnes Meta créées et pilotées pour vous", "Ciblage par métier et par zone", "Optimisation chaque semaine", "Budget pub sur votre propre compte"] },
        { nom: "CreaFlow", tag: "IA", role: "Transformer la demande en rendez-vous", points: ["Message automatique en quelques minutes, avec lien de réservation", "Qualification : ville, projet, surface ou budget, délai", "Relance automatique si pas de réponse", "Rendez-vous posé dans l'agenda de l'app, ou lead signalé pour un rappel"] },
        { nom: "CreaMotion", role: "Arrêter le scroll", points: ["Créas vidéo pensées pour les réseaux", "Tournées à partir de vos chantiers quand c'est possible"] },
        { nom: "CreaWeb", role: "Transformer le clic", points: ["Landing page dédiée, rapide sur mobile", "Formulaire qui qualifie dès la première demande"] },
      ],
    },
  },
  pageResultats: {
    surtitre: "Résultats",
    titre: "Des chiffres, pas des promesses.",
    texte: "Ce que la machine produit chez nos clients, et sur notre propre entreprise, là où on la teste avant de vous la confier.",
    chiffres: {
      surtitre: "En chiffres",
      titre: "Trois chiffres qui résument le travail.",
      items: [
        { valeur: "+20", titre: "artisans & PME accompagnés", texte: "Des métiers différents du bâtiment, une même machine : la pub, la réponse en quelques minutes, le rendez-vous dans l'agenda." },
        { valeur: "+50 000 €", titre: "de budget pub géré", texte: "Du budget Meta piloté pour nos clients. Il reste sur leur propre compte publicitaire : ils voient chaque euro et gardent la main." },
        { valeur: "x3", titre: "sur les RDV bookés de nos clients", texte: "Le levier, c'est la vitesse : un lead recontacté en quelques minutes, avec un lien pour réserver, prend rendez-vous bien plus souvent." },
      ],
    },
    cas: {
      surtitre: "Étude de cas",
      titre: "SurfaceBéton, notre labo terrain.",
      contexteTitre: "Le contexte",
      contexte: "SurfaceBéton, c'est notre propre entreprise de résine et de béton ciré, en Île-de-France. Avant de proposer quoi que ce soit, on fait tourner le système sur elle : de vraies pubs, de vraies demandes, de vrais chantiers.",
      faitTitre: "Ce qu'on a mis en place",
      fait: ["Pub Meta ciblée sur le métier et la zone", "Chaque demande recontactée en quelques minutes", "Rendez-vous posés dans l'agenda de l'app", "Suivi de chaque demande jusqu'au chantier"],
      periode: "D'août à novembre 2026",
      resultats: [
        { valeur: "164", texte: "demandes reçues" },
        { valeur: "10,70 €", texte: "de pub par demande" },
        { valeur: "4", texte: "chantiers signés" },
        { valeur: "63 560 €", texte: "HT, le plus gros chantier, parti d'une demande Facebook" },
      ],
      comparaisonTitre: "Ce qu'un chantier peut rapporter",
      pub: { label: "Pub sur la période", valeur: "≈ 1 750 €", detail: "164 demandes × 10,70 €" },
      chantier: { label: "Le plus gros chantier signé", valeur: "63 560 € HT" },
      retenirTitre: "Ce qu'on en retient",
      retenir: [
        "Un seul chantier peut payer de nombreux mois de pub.",
        "La vitesse de réponse compte autant que la pub elle-même.",
        "Une demande qualifiée vaut mieux que dix contacts à trier.",
      ],
    },
  },
};

export type Messages = typeof fr;
