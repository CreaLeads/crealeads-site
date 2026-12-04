import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Site recentré sur une page (décembre 2026) : les anciennes pages redirigent vers l'accueil.
const UPDATED = new Date("2026-12-04");

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({
    url: `${SITE_URL}${path}`,
    lastModified: UPDATED,
    changeFrequency: "monthly" as const,
    priority,
  });
  return [page("", 1), page("/mentions-legales", 0.2), page("/cgv", 0.2), page("/privacy", 0.2)];
}
