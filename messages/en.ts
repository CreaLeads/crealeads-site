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
      sansSetup: "No setup fee, no commitment.",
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
  pageOffre: {
    surtitre: "The offer",
    titre: "A calendar full of appointments with clients ready to sign.",
    sousTitre: "Without touching the ads.",
    texte: "We run the whole machine: the ads, the reply to every lead, the booking. You get slots in your calendar.",
    stack: {
      surtitre: "What's included",
      titre: "Everything between the ad and the appointment.",
      items: [
        { titre: "Managed Meta ads", texte: "Targeting by trade and area, creatives, settings, weekly optimisation. You never touch the ads manager." },
        { titre: "The CreaLeads app", texte: "Your leads arrive in real time on your phone, with a built-in calendar. Everything in one place." },
        { titre: "Every lead contacted within minutes", texte: "A message goes out automatically as soon as a request comes in, and the lead is qualified before it reaches you." },
        { titre: "The slot booked in your calendar", texte: "The client picks a slot and it lands in the app's calendar. Anyone who doesn't reply is flagged for you to call directly." },
        { titre: "Landing page and video ads", texte: "A dedicated page and videos that stop the scroll, when needed." },
      ],
    },
    prix: {
      surtitre: "The price",
      titre: "One price. Everything included.",
      montant: "€1,000",
      parMois: "/ month",
      points: ["No setup fee", "No commitment", "The whole system above, included"],
      budget: "The ad budget is on top, paid directly to Meta from your own account. You see it and you stay in control of it.",
    },
    garantie: {
      surtitre: "The guarantee",
      titre: "15 qualified requests in the first month, or it's fully refunded.",
      condition: "The condition: call back within 24 hours, from the app, the leads the system flags for you.",
      definitionTitre: "A request is qualified when:",
      definition: [
        "the phone number answers;",
        "the job site address is in your area;",
        "the project starts within 3 months;",
        "the surface area or budget is filled in.",
      ],
    },
    rarete: {
      titre: "Only one tradesperson per trade and per area.",
      texte: "If your direct competitor already works with us in your area, we won't take you on. Book 20 minutes to check whether your area is still open.",
    },
    faq: {
      surtitre: "Questions about the offer",
      titre: "Before you book.",
      items: [
        { q: "Is the ad budget included?", r: "No. You pay it directly to Meta, from your own account: we never touch that money. The amount is set with you, based on your area and how many jobs you can take on." },
        { q: "Is there a commitment?", r: "No. The subscription can be cancelled at any time by email, effective at the end of the current month." },
        { q: "What if I don't get 15 qualified requests in the first month?", r: "The first month is fully refunded, provided you called back within 24 hours, from the app, the leads the system flagged for you." },
      ],
    },
  },
  pageMethode: {
    surtitre: "The method",
    titre: "A machine that turns a click into an appointment.",
    texte: "From the ad to the job site, every step is handled. You only step in at the end: when the client is expecting you.",
    etapes: {
      surtitre: "Step by step",
      titre: "What happens between the ad and the job site.",
      vous: "Your part",
      nous: "The machine",
      items: [
        { titre: "The ad runs", texte: "Your Meta campaign reaches the right people: your trade, your area.", vous: false },
        { titre: "The lead lands in the app", texte: "Name, town, project: the request shows up in real time on your phone.", vous: false },
        { titre: "A message goes out within minutes", texte: "The lead gets a message with a booking link while they're still thinking about their project.", vous: false },
        { titre: "They pick a slot", texte: "The appointment goes straight into the app's calendar. Nothing to re-type.", vous: false },
        { titre: "If they don't reply", texte: "A follow-up goes out automatically. Still nothing? The app tells you to call them yourself.", vous: false, branche: true },
        { titre: "The appointment", texte: "You arrive at a client who is expecting you, with their project in front of you.", vous: true },
        { titre: "The job", texte: "You quote, you sign. That's your trade.", vous: true },
      ],
    },
    vitesse: {
      surtitre: "The real lever",
      titre: "Speed of reply is what books the appointment.",
      texte: "Someone asking for a quote often contacts several tradespeople. The one who replies first talks to them while they're still decided. The others call back a client who has already chosen. That's why every lead gets a message within minutes, even when you're up on a roof.",
      sans: { titre: "Without a system", points: ["The request waits until you see it", "You call back in the evening or the next day", "The client has already spoken to someone else"] },
      avec: { titre: "With CreaLeads", points: ["Message sent within minutes", "The client books their own slot", "You only call back those who didn't reply"] },
    },
    poles: {
      surtitre: "The four units",
      titre: "Who does what in the machine.",
      items: [
        { nom: "Acquisition", role: "Bring in the requests", points: ["Meta campaigns built and run for you", "Targeting by trade and area", "Weekly optimisation", "Ad budget on your own account"] },
        { nom: "CreaFlow", tag: "AI", role: "Turn the request into an appointment", points: ["Automatic message within minutes, with a booking link", "Qualification: town, project, surface area or budget, timing", "Automatic follow-up if there's no reply", "Appointment booked in the app's calendar, or lead flagged for a call"] },
        { nom: "CreaMotion", role: "Stop the scroll", points: ["Video ads made for social media", "Shot from your own job sites when possible"] },
        { nom: "CreaWeb", role: "Convert the click", points: ["A dedicated landing page, fast on mobile", "A form that qualifies from the very first request"] },
      ],
    },
  },
  pageResultats: {
    surtitre: "Results",
    titre: "Figures, not promises.",
    texte: "What the machine delivers for our clients, and on our own company, where we test it before handing it to you.",
    chiffres: {
      surtitre: "In numbers",
      titre: "Three figures that sum up the work.",
      items: [
        { valeur: "20+", titre: "tradespeople & SMEs supported", texte: "Different building trades, one machine: the ads, the reply within minutes, the appointment in the calendar." },
        { valeur: "€50,000+", titre: "in ad budget managed", texte: "Meta budget run for our clients. It stays on their own ad account: they see every euro and stay in control." },
        { valeur: "3x", titre: "more booked appointments for our clients", texte: "The lever is speed: a lead contacted within minutes, with a booking link, books an appointment far more often." },
      ],
    },
    cas: {
      surtitre: "Case study",
      titre: "SurfaceBéton, our field lab.",
      contexteTitre: "The context",
      contexte: "SurfaceBéton is our own resin and polished concrete company in the Paris region. Before offering anything, we run the system on it: real ads, real requests, real job sites.",
      faitTitre: "What we put in place",
      fait: ["Meta ads targeted on the trade and the area", "Every request contacted within minutes", "Appointments booked in the app's calendar", "Every request followed through to the job"],
      periode: "August to November 2026",
      resultats: [
        { valeur: "164", texte: "requests received" },
        { valeur: "€10.70", texte: "in ads per request" },
        { valeur: "4", texte: "jobs signed" },
        { valeur: "€63,560", texte: "excl. VAT, the largest job, from a Facebook request" },
      ],
      comparaisonTitre: "What one job can bring in",
      pub: { label: "Ads over the period", valeur: "≈ €1,750", detail: "164 requests × €10.70" },
      chantier: { label: "Largest job signed", valeur: "€63,560 excl. VAT" },
      retenirTitre: "What we take away",
      retenir: [
        "A single job can pay for many months of ads.",
        "Speed of reply matters as much as the ads themselves.",
        "One qualified request is worth more than ten contacts to sort.",
      ],
    },
  },
};
