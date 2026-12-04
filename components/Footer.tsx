import Link from "next/link";
import { GererCookies } from "@/components/v3/Consentement";

export default function Footer() {
  const liens = [
    { href: "/mentions-legales", label: "Mentions légales" },
    { href: "/politique-de-confidentialite", label: "Confidentialité" },
    { href: "/cgv", label: "CGV" },
  ];
  return (
    <footer className="border-t border-line pb-[calc(32px+env(safe-area-inset-bottom,0px))] pt-10 text-[14px] text-steel2">
      <div className="wrap flex flex-col gap-6 min-[900px]:flex-row min-[900px]:items-center">
        <p className="m-0">
          <span className="font-extrabold text-chalk [font-stretch:118%]">
            Crea<span className="text-resin">Leads</span>
          </span>{" "}
          — des clients pour les applicateurs de résine de sol en Île-de-France.
        </p>
        <nav aria-label="Liens légaux" className="flex flex-wrap gap-x-6 gap-y-2 min-[900px]:ml-auto">
          {liens.map((l) => (
            <Link key={l.href} href={l.href} className="no-underline hover:text-chalk">
              {l.label}
            </Link>
          ))}
          <GererCookies />
        </nav>
      </div>
    </footer>
  );
}
