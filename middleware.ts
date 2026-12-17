import { NextResponse, type NextRequest } from "next/server";
import { cleDepuisSegment, dossier } from "@/lib/i18n";

// Routage des langues :
//   /offre          → app/(site)/[locale=fr]/offre   (réécriture interne)
//   /en/offer       → app/(site)/[locale=en]/offre   (réécriture interne)
//   /fr/...         → redirige vers l'adresse sans préfixe
// Les pages légales, l'onboarding et l'API ne passent pas par ici.
const HORS_LANGUES = ["/mentions-legales", "/politique-de-confidentialite", "/cgv", "/onboarding"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (HORS_LANGUES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return NextResponse.next();

  const url = req.nextUrl.clone();

  // /fr/... n'est pas une adresse publique : le français est à la racine
  if (pathname === "/fr" || pathname.startsWith("/fr/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const [, , segment = "", ...reste] = pathname.split("/");
    const cle = segment ? cleDepuisSegment("en", segment) : "accueil";
    // Segment anglais inconnu : on laisse la page 404 anglaise répondre
    const interne = cle ? dossier(cle) : segment;
    url.pathname = `/en${interne ? `/${interne}` : ""}${reste.length ? `/${reste.join("/")}` : ""}`;
    return NextResponse.rewrite(url);
  }

  url.pathname = `/fr${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Ni l'API, ni les fichiers Next, ni les fichiers statiques (images, favicon, sitemap…)
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
