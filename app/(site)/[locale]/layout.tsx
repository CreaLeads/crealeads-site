import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import "../../globals.css";
import { inter, syne, scriptAvantAffichage } from "@/lib/polices";
import { LOCALES, isLocale, type Locale } from "@/lib/i18n";
import { messages } from "@/lib/messages";
import { SITE_URL, CONTACT, LEGAL } from "@/lib/site";
import { OFFRE } from "@/lib/offre";
import { OG_IMAGES } from "@/lib/seo";
import EnTete from "@/components/ui/EnTete";
import PiedDePage from "@/components/ui/PiedDePage";
import Loader from "@/components/ui/Loader";
import Reveal from "@/components/ui/Reveal";
import Consentement from "@/components/ui/Consentement";

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#FFFFFF", colorScheme: "light" };

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = (isLocale(params.locale) ? params.locale : "fr") as Locale;
  const t = messages(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.accueil.title, template: "%s — CreaLeads" },
    description: t.meta.accueil.description,
    applicationName: "CreaLeads",
    openGraph: { siteName: "CreaLeads", type: "website", images: [OG_IMAGES[locale]] },
    twitter: { card: "summary_large_image", images: [OG_IMAGES[locale].url] },
    robots: { index: true, follow: true },
  };
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: "CreaLeads",
  legalName: LEGAL.name,
  slogan: "Des clients qui viennent. Du temps qui revient.",
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  image: `${SITE_URL}/og-image.jpg`,
  email: CONTACT.email,
  address: { "@type": "PostalAddress", streetAddress: "60 rue François Ier", postalCode: "75008", addressLocality: "Paris", addressCountry: "FR" },
  areaServed: { "@type": "AdministrativeArea", name: "Île-de-France" },
  makesOffer: {
    "@type": "Offer",
    name: "Acquisition de clients pour artisans du BTP",
    priceSpecification: { "@type": "UnitPriceSpecification", price: OFFRE.prixMensuel, priceCurrency: "EUR", unitText: "mois", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } },
  },
};

export default function SiteLayout({ children, params }: { children: React.ReactNode; params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const t = messages(locale);
  return (
    <html lang={locale} className={`${syne.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptAvantAffichage }} />
      </head>
      <body>
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-pilule focus:bg-encre focus:px-4 focus:py-2 focus:text-white">
          {t.commun.lienEvitement}
        </a>
        <Loader />
        <EnTete locale={locale} t={t} />
        <main id="contenu">{children}</main>
        <PiedDePage locale={locale} t={t} />
        <Reveal />
        <Consentement />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
