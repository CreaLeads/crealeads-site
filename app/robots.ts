import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/call-launcher.html", "/onboarding", "/api/", "/design-system", "/en/design-system"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
