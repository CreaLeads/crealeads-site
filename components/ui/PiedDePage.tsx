import Link from "next/link";
import { Wordmark } from "@/components/ui/Logo";
import { GererCookies } from "@/components/ui/Consentement";
import { DASHBOARD_URL } from "@/components/ui/EnTete";
import { chemin, type Locale, type PageKey } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";
import type { Messages } from "@/messages/fr";

const PAGES: PageKey[] = ["offre", "methode", "resultats", "contact"];

export default function PiedDePage({ locale, t }: { locale: Locale; t: Messages }) {
  const lien = "text-sur-sombre no-underline hover:text-white";
  return (
    <footer className="bg-profond text-white">
      <div className="conteneur grid gap-10 py-14 min-[800px]:grid-cols-[1.4fr_1fr_1fr] min-[800px]:py-16">
        <div className="flex flex-col gap-4">
          <Wordmark variante="clair" hauteur={22} />
          <p className="m-0 max-w-[360px] font-titre text-[20px] font-bold leading-snug">{t.pied.baseline}</p>
          <p className="m-0 max-w-[360px] text-[15px] text-sur-sombre">{t.pied.description}</p>
        </div>
        <nav aria-label={t.pied.pages}>
          <p className="m-0 mb-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-sur-sombre">{t.pied.pages}</p>
          <ul className="m-0 grid list-none gap-2.5 p-0 text-[15px]">
            {PAGES.map((p) => (
              <li key={p}>
                <Link href={chemin(locale, p)} className={lien}>
                  {t.nav[p as keyof typeof t.nav]}
                </Link>
              </li>
            ))}
            <li>
              <a href={DASHBOARD_URL} className={lien}>
                {t.commun.espaceClient}
              </a>
            </li>
          </ul>
        </nav>
        <div>
          <p className="m-0 mb-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-sur-sombre">{t.pied.legal}</p>
          <ul className="m-0 grid list-none gap-2.5 p-0 text-[15px]">
            <li><Link href="/mentions-legales" hrefLang="fr" className={lien}>{t.pied.mentions}</Link></li>
            <li><Link href="/politique-de-confidentialite" hrefLang="fr" className={lien}>{t.pied.confidentialite}</Link></li>
            <li><Link href="/cgv" hrefLang="fr" className={lien}>{t.pied.cgv}</Link></li>
            <li><GererCookies /></li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className={lien}>
                {t.pied.ecrire}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="conteneur m-0 py-5 text-[13.5px] text-sur-sombre">
          © {new Date().getFullYear()} CreaLeads. {t.pied.droits}
        </p>
      </div>
    </footer>
  );
}
