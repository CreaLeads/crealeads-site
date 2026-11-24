import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

// Date de la refonte de l'accueil (novembre 2026)
const UPDATED = new Date("2026-11-24");

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, lastModified = UPDATED) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority,
  });

  return [
    page("", 1),
    page("/blog", 0.6),
    ...ARTICLES.map((a) => page(`/blog/${a.slug}`, 0.5, new Date(a.updated ?? a.date))),
    page("/mentions-legales", 0.2),
    page("/politique-de-confidentialite", 0.2),
    page("/cgv", 0.2),
  ];
}
