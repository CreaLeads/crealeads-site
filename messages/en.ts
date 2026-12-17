import type { Messages } from "@/messages/fr";

// English copy. Same rules as the French: no phone number, no third-party client.

export const en: Messages = {
  meta: {
    accueil: {
      title: "CreaLeads — Clients who come to you. Time that comes back.",
      description:
        "Client acquisition for construction trades in the Paris region: managed Meta ads, every lead contacted within minutes, and the appointment booked straight into your calendar. €1,000/month, no setup fee.",
    },
    offre: { title: "The offer", description: "A calendar full of appointments with clients ready to sign, without touching the ads. €1,000/month, no setup fee, guaranteed in the first month." },
    methode: { title: "The method", description: "The CreaLeads machine step by step: from Meta ads to the job site, with every lead answered within minutes." },
    resultats: { title: "Results", description: "CreaLeads results for construction trades and SMEs, and the SurfaceBéton case, our field lab." },
    contact: { title: "Contact", description: "Book 20 minutes with CreaLeads or leave your details: we'll look at what we can do for your trade and your area." },
  },
  commun: {
    reserver: "Book a 20-min call",
    reserverCourt: "Book a call",
    voirOffre: "See the offer",
    espaceClient: "Client area",
    menu: "Menu",
    fermer: "Close",
    langue: "Language",
    autreLangue: { code: "FR", label: "Français" },
    lienEvitement: "Skip to content",
    exemple: "Example",
    enPreparation: "This page is coming very soon.",
    retourAccueil: "Back to home",
  },
  nav: {
    offre: "The offer",
    methode: "Method",
    resultats: "Results",
    contact: "Contact",
  },
  pied: {
    baseline: "Clients who come to you. Time that comes back.",
    description: "Client acquisition for construction trades and building SMEs in the Paris region.",
    pages: "Pages",
    legal: "Information",
    mentions: "Legal notice",
    confidentialite: "Privacy",
    cgv: "Terms of sale",
    ecrire: "Email us",
    droits: "All rights reserved.",
  },
  accueil: {
    hero: {
      surtitre: "Client acquisition for construction trades in the Paris region",
      titre: ["We fill your calendar.", "You fill your job sites."],
      baseline: "Clients who come to you. Time that comes back.",
      texte:
        "We run your ads, answer every lead within minutes, and the appointment lands in your calendar. You stay on the job site.",
      carte: {
        titre: "New lead",
        quand: "2 min ago",
        nom: "Karim B.",
        projet: "Bathroom renovation, Vincennes",
        etapes: ["Message sent within 2 min", "Slot picked by the client", "Appointment booked: Tuesday 2 pm"],
        agenda: "Calendar",
      },
    },
    preuves: [
      { valeur: "20+", texte: "tradespeople & SMEs supported" },
      { valeur: "€50,000+", texte: "in ad budget managed" },
      { valeur: "3x", texte: "more booked appointments for our clients" },
    ],
    poles: {
      surtitre: "Four units, one machine",
      titre: "What keeps running for you while you're on the job site.",
      vedette: "At the core",
      support: "In support",
      items: [
        { nom: "Acquisition", texte: "Managed Meta ads that bring in requests from your area and your trade.", vedette: true },
        { nom: "CreaFlow", tag: "AI", texte: "Every lead contacted within minutes, qualified, and the appointment booked in your calendar.", vedette: true },
        { nom: "CreaMotion", texte: "Video ads that stop the scroll, when you need them.", vedette: false },
        { nom: "CreaWeb", texte: "The landing page that turns a click into a request.", vedette: false },
      ],
    },
    offre: {
      surtitre: "The offer",
      titre: "A full calendar, without touching the ads.",
      prix: "€1,000",
      parMois: "/ month",
      sansSetup: "No setup fee.",
      inclus: [
        "Managed Meta ads",
        "The CreaLeads app: real-time leads and a built-in calendar",
        "Every lead contacted and qualified within minutes",
        "The slot booked straight into your calendar",
        "Landing page and video ads when needed",
      ],
      lien: "See the full offer",
    },
    labo: {
      surtitre: "Our field lab",
      titre: "SurfaceBéton: where the system is tested for real.",
      texte:
        "SurfaceBéton is our own resin flooring company in the Paris region. Every setting goes through it first, on real job sites, before it reaches you.",
      periode: "August to November 2026",
      chiffres: [
        { valeur: "164", texte: "requests received" },
        { valeur: "€10.70", texte: "in ads per request" },
        { valeur: "€63,560", texte: "excl. VAT, the largest job signed" },
      ],
    },
    garantie: {
      surtitre: "The guarantee",
      titre: "15 qualified requests in the first month, or it's fully refunded.",
      condition: "One condition: call back within 24 hours, from the app, the leads the system flags for you.",
      rarete: "Only one tradesperson per trade and per area.",
    },
    faq: {
      surtitre: "Questions",
      titre: "What people ask us most.",
      items: [
        {
          q: "Who answers the clients?",
          r: "The system first: every new lead gets a message within minutes with a link to pick a slot. If they don't reply, a follow-up goes out, then the app tells you to call them.",
        },
        {
          q: "What is the CreaLeads app?",
          r: "Your space on your phone: leads arrive in real time, appointments land in the built-in calendar, and you see right away who to call back.",
        },
        {
          q: "How does the guarantee work?",
          r: "If you don't get 15 qualified requests in the first month, that month is fully refunded. One condition: call back within 24 hours, via the app, the leads the system flags for you.",
        },
        { q: "Do you work with my competitor?", r: "No. We take only one tradesperson per trade and per area." },
        { q: "Which trades?", r: "Construction tradespeople and building SMEs in the Paris region." },
      ],
    },
    final: {
      titre: "Your calendar, filled. Your time, back.",
      texte: "20 minutes to look at your trade, your area, and what we can run for you.",
    },
  },
};
