import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { chemin, type Locale, type PageKey } from "@/lib/i18n";

export const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "crealeads. — Des clients qui viennent. Du temps qui revient.",
};

// Image de partage par langue (générée à 1200 × 630, aux couleurs de la marque)
export const OG_IMAGES: Record<"fr" | "en", typeof OG_IMAGE> = {
  fr: OG_IMAGE,
  en: { url: "/og-image-en.jpg", width: 1200, height: 630, alt: "crealeads. — Clients who come to you. Time that comes back." },
};

const OG_LOCALE: Record<Locale, string> = { fr: "fr_FR", en: "en_GB" };

// Métadonnées complètes d'une page traduite : canonique, versions FR/EN
// (hreflang), Open Graph et Twitter. Next fusionne superficiellement : un
// openGraph défini ici remplace celui du layout, d'où l'image répétée.
export function metaPage(locale: Locale, page: PageKey, title: string, description: string): Metadata {
  const url = `${SITE_URL}${chemin(locale, page)}`.replace(/\/$/, "");
  return {
    title: page === "accueil" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url || SITE_URL,
      languages: {
        fr: `${SITE_URL}${chemin("fr", page)}`.replace(/\/$/, ""),
        en: `${SITE_URL}${chemin("en", page)}`,
        "x-default": `${SITE_URL}${chemin("fr", page)}`.replace(/\/$/, ""),
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "CreaLeads",
      locale: OG_LOCALE[locale],
      alternateLocale: locale === "fr" ? ["en_GB"] : ["fr_FR"],
      type: "website",
      images: [OG_IMAGES[locale]],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGES[locale].url] },
  };
}

// Pages en français seulement (légales)
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "CreaLeads", locale: "fr_FR", type: "website", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}
