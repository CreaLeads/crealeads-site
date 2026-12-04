import Link from "next/link";
import Formulaire, { BoutonRdv } from "@/components/v2/Formulaire";
import { OFFRE, PREUVE, TELEPHONE, TELEPHONE_LIEN, euros } from "@/lib/offre";
import { CONTACT, DASHBOARD_URL, LEGAL } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "CreaLeads — Des clients pour les applicateurs de résine de sol en Île-de-France",
  description: `Des demandes de chantier en résine de sol, chaque semaine. ${OFFRE.garantieLeadsParMois} demandes qualifiées par mois garanties, sinon le mois suivant est offert. ${euros(OFFRE.prixMensuel)}/mois.`,
  path: "/",
  ogTitle: "Des clients qui veulent un sol en résine. Chaque semaine.",
});

const btnNoir =
  "inline-flex items-center justify-center h-12 px-6 rounded-pill bg-ink text-white font-semibold hover:bg-emerald-dark transition-colors";
const btnClair =
  "inline-flex items-center justify-center h-12 px-6 rounded-pill border border-stroke-strong bg-surface text-ink font-semibold hover:border-emerald hover:text-emerald-dark transition-colors";

function Coche() {
  return (
    <svg className="w-5 h-5 text-emerald-dark flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function Titre({ sur, children }: { sur: string; children: React.ReactNode }) {
  return (
    <div className="max-w-2xl mb-8 sm:mb-12">
      <div className="text-xs sm:text-sm font-semibold text-emerald-dark uppercase tracking-wider mb-3">{sur}</div>
      <h2 className="font-display text-display-md">{children}</h2>
    </div>
  );
}

const FAQ = [
  {
    q: `Et si je n'ai pas mes ${OFFRE.garantieLeadsParMois} demandes dans le mois ?`,
    r: "Le mois suivant est offert. Le risque est pour nous, pas pour vous.",
  },
  {
    q: "C'est quoi, une demande qualifiée ?",
    r: "Un numéro joignable, une adresse dans votre zone, un projet prévu dans les 3 mois, et une surface ou un budget renseigné. Le reste ne compte pas dans la garantie.",
  },
  {
    q: "Le budget publicitaire, il va où ?",
    r: `Directement à Meta, depuis votre propre compte publicitaire. Il s'ajoute aux ${euros(OFFRE.prixMensuel)} et vous en gardez la propriété. La garantie s'applique à partir de ${euros(OFFRE.budgetPubMinimum)} de budget par mois.`,
  },
  {
    q: `Pourquoi ${OFFRE.engagementMois} mois d'engagement ?`,
    r: "Une campagne a besoin de quelques semaines pour trouver les bonnes personnes. Trois mois, c'est le temps de juger sur des chantiers signés, pas sur une impression.",
  },
  {
    q: "Pourquoi uniquement la résine de sol ?",
    r: "Parce que c'est notre métier. On pose de la résine avec SurfaceBéton : on connaît vos clients, vos prix et vos chantiers.",
  },
];

export default function Accueil() {
  return (
    <main className="min-h-screen bg-bg text-ink">
      {/* Navigation */}
      <header className="sticky top-0 z-30 bg-bg/85 backdrop-blur-md border-b border-stroke">
        <nav className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link href="/" className="font-display text-xl sm:text-2xl font-bold tracking-tight">
            Crea<span className="text-emerald">Leads</span>
          </Link>
          <div className="flex items-center gap-2">
            <a href={DASHBOARD_URL} className="hidden sm:inline-flex text-sm font-semibold text-muted hover:text-ink px-3">
              Se connecter
            </a>
            <BoutonRdv className="inline-flex items-center h-10 px-4 rounded-pill bg-ink text-white text-sm font-semibold hover:bg-emerald-dark transition-colors">
              Réserver 20 min
            </BoutonRdv>
          </div>
        </nav>
      </header>

      {/* 1. La destination */}
      <section className="px-5 sm:px-6 pt-14 sm:pt-24 pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.25fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex px-3.5 py-1.5 mb-6 rounded-pill border border-stroke bg-surface text-xs sm:text-sm font-semibold text-muted">
              Pour les {OFFRE.metier} en {OFFRE.zone}
            </div>
            <h1 className="font-display text-display-xl mb-6">
              Des clients qui veulent un sol en résine.
              <br />
              <span className="text-emerald-dark">Chaque semaine.</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted max-w-xl mb-8 leading-relaxed">
              On vous amène des gens qui ont un projet. Vous, vous signez des chantiers.{" "}
              <strong className="text-ink">{OFFRE.garantieLeadsParMois} demandes qualifiées par mois, garanties</strong>, sinon le mois suivant est offert.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <BoutonRdv className={btnNoir}>Réserver 20 min avec Enzo</BoutonRdv>
              <a href="#rappel" className={btnClair}>Être rappelé</a>
            </div>
            {TELEPHONE && (
              <p className="mt-4 text-sm text-muted">
                Ou appelez directement : <a href={`tel:${TELEPHONE_LIEN}`} className="font-semibold text-ink underline">{TELEPHONE}</a>
              </p>
            )}
          </div>

          <div className="rounded-card bg-surface border border-stroke p-6 sm:p-8 shadow-ds-md">
            <div className="text-sm font-semibold text-muted mb-5">Ce que vous recevez, concrètement</div>
            <ul className="space-y-4">
              {[
                "Des demandes de particuliers et d'entreprises dans votre zone",
                "Chaque demande filtrée : joignable, projet sous 3 mois, surface ou budget",
                "Elles arrivent dans votre tableau de bord, consultable depuis votre téléphone",
                "Vous rappelez, vous chiffrez, vous signez",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-[15px] sm:text-base">
                  <Coche />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. La preuve */}
      <section className="px-5 sm:px-6 py-16 sm:py-24 bg-ink text-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10 sm:mb-14">
            <div className="text-xs sm:text-sm font-semibold text-emerald uppercase tracking-wider mb-3">La preuve</div>
            <h2 className="font-display text-display-md mb-5">On l&apos;a d&apos;abord fait pour nous.</h2>
            <p className="text-white/70 text-lg leading-relaxed">
              Avec mon père, je dirige SurfaceBéton, une entreprise de résine de sol en Île-de-France. Avant de vendre la méthode,
              on l&apos;a testée sur nos propres chantiers. Résultats réels, {PREUVE.periode} :
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { v: String(PREUVE.demandes), l: "demandes de chantier reçues" },
              { v: PREUVE.coutParDemande, l: "de publicité par demande" },
              { v: String(PREUVE.chantiersSignes), l: "chantiers signés" },
              { v: PREUVE.plusGrosChantier, l: "le plus gros, signé depuis une demande Facebook" },
            ].map((s) => (
              <div key={s.l} className="rounded-card border border-white/15 bg-white/5 p-5 sm:p-6">
                <div className="font-display text-3xl sm:text-4xl font-bold text-emerald mb-2">{s.v}</div>
                <div className="text-sm text-white/70 leading-snug">{s.l}</div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-white/50">Enzo Wagner, fondateur de CreaLeads et associé de SurfaceBéton.</p>
        </div>
      </section>

      {/* 3. L'offre */}
      <section id="offre" className="px-5 sm:px-6 py-16 sm:py-24 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <Titre sur="L'offre">Une offre. Un prix. Une garantie.</Titre>
          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-6 items-stretch">
            <div className="rounded-card bg-surface border-2 border-emerald p-6 sm:p-8 flex flex-col">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-display text-5xl font-extrabold">{euros(OFFRE.prixMensuel)}</span>
                <span className="text-muted font-semibold">/ mois</span>
              </div>
              <div className="text-sm text-muted mb-6">
                Aucun frais de mise en route · engagement {OFFRE.engagementMois} mois · budget publicitaire en plus
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Vos campagnes Facebook et Instagram, dans votre zone, montées et suivies par nous",
                  "Des visuels et des textes qui parlent de vos chantiers",
                  "Le filtrage de chaque demande avant qu'elle vous arrive",
                  "Votre tableau de bord : demandes, rappels, devis, au même endroit",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <Coche />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <BoutonRdv className={`${btnNoir} mt-auto`}>Voir si ma zone est libre</BoutonRdv>
            </div>
            <div className="rounded-card bg-brand-50 border border-brand-200 p-6 sm:p-8">
              <div className="font-display text-display-sm mb-4">La garantie</div>
              <p className="text-lg leading-relaxed mb-6">
                <strong>{OFFRE.garantieLeadsParMois} demandes qualifiées par mois.</strong> Si on n&apos;y arrive pas, le mois suivant ne vous coûte rien.
              </p>
              <div className="text-sm font-semibold text-muted mb-3">Une demande qualifiée, c&apos;est :</div>
              <ul className="space-y-2.5">
                {["Un numéro joignable", "Une adresse dans votre zone", "Un projet prévu dans les 3 mois", "Une surface ou un budget renseigné"].map((t) => (
                  <li key={t} className="flex gap-3">
                    <Coche />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Comment ça se passe */}
      <section className="px-5 sm:px-6 py-16 sm:py-24 bg-surface-alt border-y border-stroke">
        <div className="max-w-6xl mx-auto">
          <Titre sur="Comment ça se passe">Trois étapes. Vous ne gérez que la dernière.</Titre>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { n: "1", t: "On en parle 20 minutes", d: "Votre zone, vos chantiers, vos prix. On vous dit franchement si ça peut marcher chez vous." },
              { n: "2", t: "On lance vos campagnes", d: "Ciblées sur votre zone et votre type de chantier. Vous n'avez rien à apprendre." },
              { n: "3", t: "Vous rappelez, vous signez", d: "Les demandes arrivent filtrées. Votre seul travail : décrocher et chiffrer." },
            ].map((e) => (
              <div key={e.n} className="rounded-card bg-surface border border-stroke p-6">
                <div className="w-9 h-9 rounded-full bg-ink text-white flex items-center justify-center font-bold mb-4">{e.n}</div>
                <div className="font-display text-xl font-bold mb-2">{e.t}</div>
                <p className="text-muted leading-relaxed">{e.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section id="faq" className="px-5 sm:px-6 py-16 sm:py-24">
        <div className="max-w-3xl mx-auto">
          <Titre sur="Questions">Ce qu&apos;on nous demande au téléphone.</Titre>
          <div className="divide-y divide-stroke border-y border-stroke">
            {FAQ.map((x) => (
              <details key={x.q} className="group py-5">
                <summary className="flex justify-between items-center gap-4 cursor-pointer list-none font-semibold text-lg">
                  {x.q}
                  <span className="text-2xl text-muted group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-muted leading-relaxed">{x.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Rappel */}
      <section id="rappel" className="px-5 sm:px-6 py-16 sm:py-24 bg-canvas scroll-mt-20">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-display text-display-md mb-4">Votre zone est peut-être encore libre.</h2>
            <p className="text-lg text-muted leading-relaxed mb-6">
              Laissez votre numéro, Enzo vous rappelle. Ou réservez directement 20 minutes dans son agenda.
            </p>
            <BoutonRdv className={btnClair}>Réserver 20 min</BoutonRdv>
          </div>
          <Formulaire />
        </div>
      </section>

      {/* Pied de page */}
      <footer className="px-5 sm:px-6 py-10 border-t border-stroke text-sm text-muted">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
          <div>
            <span className="font-display font-bold text-ink">
              Crea<span className="text-emerald">Leads</span>
            </span>{" "}
            · {LEGAL.name} · SIREN {LEGAL.siren}
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href={`mailto:${CONTACT.email}`} className="hover:text-ink">{CONTACT.email}</a>
            <Link href="/mentions-legales" className="hover:text-ink">Mentions légales</Link>
            <Link href="/cgv" className="hover:text-ink">CGV</Link>
            <Link href="/privacy" className="hover:text-ink">Confidentialité</Link>
            <a href={DASHBOARD_URL} className="hover:text-ink">Se connecter</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
