"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { chemin, cleDepuisSegment, type Locale } from "@/lib/i18n";

// Lien vers la même page dans l'autre langue
export default function ChoixLangue({ locale, code, label }: { locale: Locale; code: string; label: string }) {
  const pathname = usePathname() || "/";
  const autre: Locale = locale === "fr" ? "en" : "fr";
  const segments = pathname.split("/").filter(Boolean);
  const segment = locale === "en" ? segments[1] ?? "" : segments[0] ?? "";
  const cle = cleDepuisSegment(locale, segment) ?? "accueil";
  return (
    <Link
      href={chemin(autre, cle)}
      hrefLang={autre}
      lang={autre}
      aria-label={label}
      className="inline-flex h-11 min-w-11 items-center justify-center rounded-pilule px-3 text-[14px] font-semibold text-encre no-underline hover:bg-brume"
    >
      {code}
    </Link>
  );
}
