/** @type {import('next').NextConfig} */

// Pages retirées lors de la refonte (novembre 2026) : leurs promesses ne
// correspondaient plus à l'offre. Redirections permanentes vers l'accueil.
const RETIRED = [
  { source: "/metiers", destination: "/#plateforme" },
  { source: "/metiers/:slug*", destination: "/#plateforme" },
  { source: "/zones", destination: "/#questionnaire" },
  { source: "/zones/:slug*", destination: "/#questionnaire" },
  { source: "/alternative-plateformes-leads", destination: "/#plateforme" },
  { source: "/plateforme", destination: "/#plateforme" },
  { source: "/agents", destination: "/#plateforme" },
  { source: "/offres", destination: "/#prix" },
  { source: "/tarifs", destination: "/#prix" },
  { source: "/privacy", destination: "/politique-de-confidentialite" },
];

const nextConfig = {
  async redirects() {
    return RETIRED.map((r) => ({ ...r, permanent: true }));
  },
};

export default nextConfig;
