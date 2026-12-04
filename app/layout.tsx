import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SITE_URL, CONTACT, LEGAL, AUTHOR } from "@/lib/site";
import { OFFRE, TELEPHONE_LIEN } from "@/lib/offre";
import { OG_IMAGE } from "@/lib/seo";

// Archivo variable, réduite aux caractères français et aux plages utilisées
// (graisse 400–800, largeur 100–125 %) : 48 Ko au lieu de 90. Licence OFL.
// JetBrains Mono pour les chiffres, non préchargée (hors du premier écran mobile).
const archivo = localFont({
  src: "./fonts/archivo-var-fr.woff2",
  variable: "--font-archivo",
  display: "swap",
  weight: "400 800",
  declarations: [{ prop: "font-stretch", value: "100% 125%" }],
  adjustFontFallback: "Arial",
});
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["700"], variable: "--font-mono", display: "swap", preload: false });

export const viewport: Viewport = {
  themeColor: "#0A1110",
  colorScheme: "dark",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CreaLeads — Des clients qui veulent un sol en résine, en Île-de-France",
    template: "%s — CreaLeads",
  },
  description:
    "Pour les applicateurs de résine de sol en Île-de-France : on trouve les gens qui ont un projet, vous rappelez et vous signez. 1 000 € par mois, 15 demandes qualifiées garanties.",
  authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
  creator: "CreaLeads",
  publisher: "CreaLeads",
  applicationName: "CreaLeads",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  icons: {
    icon: [
      { url: "/favicon-v2.ico", sizes: "32x32", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  openGraph: { siteName: "CreaLeads", locale: "fr_FR", type: "website", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#organization`,
  name: "CreaLeads",
  legalName: LEGAL.name,
  description: "Des demandes de clients pour les applicateurs de résine de sol en Île-de-France.",
  url: SITE_URL,
  logo: `${SITE_URL}/icon-192.png`,
  image: `${SITE_URL}/og-image.jpg`,
  email: CONTACT.email,
  ...(TELEPHONE_LIEN ? { telephone: TELEPHONE_LIEN } : {}),
  vatID: LEGAL.vat,
  address: { "@type": "PostalAddress", streetAddress: "60 rue François Ier", postalCode: "75008", addressLocality: "Paris", addressCountry: "FR" },
  areaServed: { "@type": "AdministrativeArea", name: "Île-de-France" },
  founder: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
  sameAs: [AUTHOR.url],
  makesOffer: {
    "@type": "Offer",
    name: "Demandes de clients pour applicateurs de résine de sol",
    description: `Abonnement mensuel, sans frais de mise en route, engagement ${OFFRE.engagementMois} mois. ${OFFRE.garantieDemandesParMois} demandes qualifiées par mois, sinon le mois suivant est offert. Budget publicitaire en plus, payé directement à Meta.`,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: OFFRE.prixMensuel,
      priceCurrency: "EUR",
      unitText: "mois",
      referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
    },
    areaServed: { "@type": "AdministrativeArea", name: "Île-de-France" },
  },
};

// Avant le premier affichage : active les apparitions au scroll seulement si le
// visiteur n'a pas demandé moins de mouvement (pas de saut de mise en page ensuite).
const motionFlag = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("motion")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${archivo.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body>
        {children}
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
