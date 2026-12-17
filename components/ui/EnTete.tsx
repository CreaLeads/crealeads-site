import Link from "next/link";
import { Wordmark } from "@/components/ui/Logo";
import CalButton from "@/components/ui/CalButton";
import ChoixLangue from "@/components/ui/ChoixLangue";
import { chemin, type Locale, type PageKey } from "@/lib/i18n";
import type { Messages } from "@/messages/fr";

export const DASHBOARD_URL = "https://dashboard.crealeads.fr";

const LIENS: PageKey[] = ["offre", "methode", "resultats", "contact"];

export default function EnTete({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <header className="sticky top-0 z-50 border-b border-filet/80 bg-white/85 backdrop-blur-xl">
      <div className="conteneur flex h-[68px] items-center gap-3 min-[640px]:gap-6">
        <Link href={chemin(locale, "accueil")} aria-label="crealeads. — accueil" className="flex-none">
          <Wordmark hauteur={20} className="h-[15px] w-auto min-[640px]:h-[20px]" />
        </Link>

        <nav aria-label="Navigation principale" className="ml-auto hidden items-center gap-1 min-[1000px]:flex">
          {LIENS.map((p) => (
            <Link key={p} href={chemin(locale, p)} className="rounded-pilule px-3.5 py-2 text-[15px] font-medium text-encre no-underline hover:bg-brume">
              {t.nav[p as keyof typeof t.nav]}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 min-[1000px]:ml-0">
          <span className="hidden min-[640px]:inline-flex">
            <ChoixLangue locale={locale} code={t.commun.autreLangue.code} label={t.commun.autreLangue.label} />
          </span>
          <a href={DASHBOARD_URL} className="hidden h-11 items-center rounded-pilule px-3.5 text-[15px] font-medium text-encre no-underline hover:bg-brume min-[1000px]:inline-flex">
            {t.commun.espaceClient}
          </a>
          <CalButton className="bouton bouton-principal ml-1 !min-h-[44px] whitespace-nowrap !px-4 !text-[15px] min-[1000px]:!px-5">
            <span className="min-[420px]:hidden">{t.commun.reserverCourt}</span>
            <span className="hidden min-[420px]:inline">{t.commun.reserver}</span>
          </CalButton>

          {/* Menu mobile, sans JavaScript */}
          <details className="group relative min-[1000px]:hidden">
            <summary
              aria-label={t.commun.menu}
              className="ml-1 flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-pilule border border-filet-fort [&::-webkit-details-marker]:hidden"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="group-open:hidden">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="hidden group-open:block">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </summary>
            <nav aria-label={t.commun.menu} className="absolute right-0 top-[56px] grid w-[260px] gap-1 rounded-carte border border-filet bg-white p-3 shadow-flottante">
              {LIENS.map((p) => (
                <Link key={p} href={chemin(locale, p)} className="rounded-xl px-3 py-3 text-[16px] font-medium text-encre no-underline hover:bg-brume">
                  {t.nav[p as keyof typeof t.nav]}
                </Link>
              ))}
              <a href={DASHBOARD_URL} className="rounded-xl px-3 py-3 text-[16px] font-medium text-encre no-underline hover:bg-brume">
                {t.commun.espaceClient}
              </a>
              <div className="border-t border-filet pt-2 min-[640px]:hidden">
                <ChoixLangue locale={locale} code={t.commun.autreLangue.label} label={t.commun.autreLangue.label} />
              </div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
