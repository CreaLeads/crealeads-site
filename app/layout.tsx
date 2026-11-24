import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SITE_URL, CONTACT, LEGAL, AUTHOR } from "@/lib/site";
import { OG_IMAGE } from "@/lib/seo";

// Archivo variable, avec l'axe de largeur (wdth) utilisé par les titres
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  style: ["normal", "italic"],
  variable: "--font-archivo",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0D1517",
  colorScheme: "dark",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CreaLeads.ai — Plateforme d'acquisition pour les métiers du bâtiment",
    template: "%s — CreaLeads.ai",
  },
  description:
    "Campagnes Meta montées sur votre zone et votre métier, puis une plateforme qui trie, chiffre et relance chaque demande jusqu'au devis envoyé. Construite et utilisée d'abord par Surface Béton, entreprise de résine en Île-de-France.",
  authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
  creator: "CreaLeads",
  publisher: "CreaLeads",
  applicationName: "CreaLeads.ai",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: [
      { url: "/favicon-v2.ico", sizes: "32x32", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  openGraph: {
    siteName: "CreaLeads.ai",
    locale: "fr_FR",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#organization`,
  name: "CreaLeads.ai",
  legalName: LEGAL.name,
  description:
    "Plateforme d'acquisition pour les métiers du bâtiment : campagnes Meta, pipeline des demandes, assistant devis et relances.",
  url: SITE_URL,
  logo: `${SITE_URL}/icon-192.png`,
  image: `${SITE_URL}/og-image.jpg`,
  email: CONTACT.email,
  telephone: CONTACT.phone,
  vatID: LEGAL.vat,
  address: {
    "@type": "PostalAddress",
    streetAddress: "60 rue François Ier",
    postalCode: "75008",
    addressLocality: "Paris",
    addressCountry: "FR",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Île-de-France" },
    { "@type": "AdministrativeArea", name: "Centre-Val de Loire" },
  ],
  founder: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
  sameAs: [AUTHOR.url],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={archivo.variable}>
      <body>
        {children}
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
      </body>
    </html>
  );
}
