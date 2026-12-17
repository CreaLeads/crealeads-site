import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { chemin, LOCALES, PAGES, type PageKey } from "@/lib/i18n";

// Pages publiées : les autres entrées du menu s'ajoutent quand leur contenu est prêt
const PUBLIEES: PageKey[] = ["accueil", "offre", "methode", "resultats", "contact"];
const MISE_A_JOUR = new Date("2026-12-17");

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string) => `${SITE_URL}${p}`.replace(/\/$/, "") || SITE_URL;
  const traduites = PUBLIEES.flatMap((page) =>
    LOCALES.map((locale) => ({
      url: url(chemin(locale, page)),
      lastModified: MISE_A_JOUR,
      changeFrequency: "monthly" as const,
      priority: page === "accueil" ? 1 : 0.8,
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, url(chemin(l, page))])) },
    }))
  );
  const legales = ["/mentions-legales", "/politique-de-confidentialite", "/cgv"].map((p) => ({
    url: url(p),
    lastModified: MISE_A_JOUR,
    changeFrequency: "yearly" as const,
    priority: 0.2,
  }));
  void PAGES;
  return [...traduites, ...legales];
}
