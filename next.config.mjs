/** @type {import('next').NextConfig} */

// Pages retirées (novembre et décembre 2026) : leurs promesses ne correspondent
// plus à l'offre résine à 1 000 €/mois. Redirections permanentes vers l'accueil.
const RETIRED = [
  { source: "/metiers", destination: "/#comment" },
  { source: "/metiers/:slug*", destination: "/#comment" },
  { source: "/zones", destination: "/" },
  { source: "/zones/:slug*", destination: "/" },
  { source: "/alternative-plateformes-leads", destination: "/#comment" },
  { source: "/plateforme", destination: "/#comment" },
  { source: "/agents", destination: "/#comment" },
  { source: "/offres", destination: "/#offre" },
  { source: "/tarifs", destination: "/#offre" },
  { source: "/privacy", destination: "/politique-de-confidentialite" },
  { source: "/blog", destination: "/" },
  { source: "/blog/:slug*", destination: "/" },
];

const nextConfig = {
  async redirects() {
    return RETIRED.map((r) => ({ ...r, permanent: true }));
  },
};

export default nextConfig;
