import { NextResponse, type NextRequest } from "next/server";

// Site recentré sur une seule page (offre résine de sol, décembre 2026).
// Les anciennes pages (offre à 497 €, métiers, zones, blog…) ne sont plus à jour :
// elles renvoient vers l'accueil tant qu'elles n'ont pas été réécrites.
const OPEN_PATHS = ["/", "/mentions-legales", "/privacy", "/cgv", "/onboarding"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (OPEN_PATHS.some((p) => pathname === p || (p !== "/" && pathname.startsWith(`${p}/`)))) {
    return NextResponse.next();
  }
  return NextResponse.redirect(new URL("/", req.url), 307);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*).*)"],
};
