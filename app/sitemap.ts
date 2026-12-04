import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Date de la refonte v3 (décembre 2026)
const UPDATED = new Date("2026-12-04");

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({
    url: `${SITE_URL}${path}`,
    lastModified: UPDATED,
    changeFrequency: "monthly" as const,
    priority,
  });
  return [page("", 1), page("/mentions-legales", 0.2), page("/politique-de-confidentialite", 0.2), page("/cgv", 0.2)];
}
