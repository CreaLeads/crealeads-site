import Link from "next/link";
import { CAL_URL } from "@/lib/offre";

const NAV = [
  { href: "/#preuve", label: "La preuve" },
  { href: "/#comment", label: "Comment ça se passe" },
  { href: "/#offre", label: "L'offre" },
  { href: "/#questions", label: "Questions" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ink/80 backdrop-blur-xl">
      <div className="wrap flex h-[68px] items-center gap-3 min-[900px]:gap-8">
        <Link href="/" className="text-[21px] font-extrabold tracking-[-0.03em] text-chalk no-underline [font-stretch:118%]">
          Crea<span className="text-resin">Leads</span>
        </Link>
        <nav aria-label="Navigation principale" className="ml-auto hidden gap-7 text-[15px] text-steel min-[900px]:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="no-underline transition-colors hover:text-chalk">
              {n.label}
            </Link>
          ))}
        </nav>
        <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-p ml-auto !min-h-[44px] whitespace-nowrap !px-4 !text-[14.5px] min-[900px]:ml-0 min-[900px]:!px-5 min-[900px]:!text-[15px]">
          Réserver 20 min
        </a>
        {/* Menu mobile sans JavaScript */}
        <details className="relative min-[900px]:hidden">
          <summary
            aria-label="Ouvrir le menu"
            className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-line2 [&::-webkit-details-marker]:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </summary>
          <nav aria-label="Menu" className="absolute right-0 top-[54px] grid w-[240px] gap-1 rounded-2xl border border-line2 bg-ink2 p-3 shadow-2xl">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="rounded-xl px-3 py-3 text-[16px] text-chalk no-underline hover:bg-ink3">
                {n.label}
              </Link>
            ))}
            <Link href="/#rappel" className="rounded-xl px-3 py-3 text-[16px] text-resin no-underline hover:bg-ink3">
              Être rappelé
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
