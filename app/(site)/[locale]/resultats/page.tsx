import Link from "next/link";
import CalButton from "@/components/ui/CalButton";
import { Coche, TeteDeSection } from "@/components/ui/Blocs";
import { messages } from "@/lib/messages";
import { metaPage } from "@/lib/seo";
import { PREUVE } from "@/lib/offre";
import { chemin, type Locale } from "@/lib/i18n";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props) {
  const t = messages(params.locale);
  return metaPage(params.locale, "resultats", t.meta.resultats.title, t.meta.resultats.description);
}

// Part de la pub dans le plus gros chantier, pour la barre de comparaison
const PUB_TOTALE = PREUVE.demandes * PREUVE.coutParDemande; // ≈ 1 755 €
const PART_PUB = Math.max((PUB_TOTALE / PREUVE.plusGrosChantier) * 100, 1.5);

export default function PageResultats({ params }: Props) {
  const { locale } = params;
  const t = messages(locale);
  const r = t.pageResultats;
  const c = r.cas;

  return (
    <>
      {/* Intro */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="halo -right-[12%] -top-[30%] h-[560px] w-[560px] animate-derive" />
        <div className="conteneur relative max-w-[920px] pb-16 pt-14 min-[900px]:pb-24 min-[900px]:pt-20">
          <p className="surtitre m-0">{r.surtitre}</p>
          <h1 className="mt-5 text-titre-xl">{r.titre}</h1>
          <p className="m-0 mt-6 max-w-[640px] text-intro text-gris">{r.texte}</p>
        </div>
      </section>

      {/* Les trois chiffres, développés */}
      <section className="section bg-brume">
        <div className="conteneur">
          <TeteDeSection surtitre={r.chiffres.surtitre} titre={r.chiffres.titre} />
          <ul className="m-0 mt-12 grid list-none gap-4 p-0 min-[900px]:grid-cols-3">
            {r.chiffres.items.map((it, i) => (
              <li key={it.titre} data-reveal={i * 90} className="carte flex flex-col p-7">
                <span className="whitespace-nowrap font-titre text-[clamp(2.1rem,3.2vw,2.75rem)] font-extrabold leading-none tracking-[-0.03em]">{it.valeur}</span>
                <span className="mt-3 text-[17px] font-semibold">{it.titre}</span>
                <span aria-hidden="true" className="my-5 h-px w-12 bg-signature" />
                <p className="m-0 text-[16px] text-gris">{it.texte}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Le cas SurfaceBéton */}
      <section className="section">
        <div className="conteneur">
          <TeteDeSection surtitre={c.surtitre} titre={c.titre} />

          <div className="mt-12 grid gap-4 min-[960px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="carte p-7 min-[900px]:p-9" data-reveal>
              <h3 className="text-titre-s">{c.contexteTitre}</h3>
              <p className="m-0 mt-3 text-[16.5px] leading-relaxed text-gris">{c.contexte}</p>
              <h3 className="mt-8 text-titre-s">{c.faitTitre}</h3>
              <ul className="m-0 mt-4 grid list-none gap-3 p-0">
                {c.fait.map((f) => (
                  <li key={f} className="flex gap-3 text-[16px]">
                    <Coche />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-carte bg-encre p-7 text-white min-[900px]:p-9" data-reveal>
              <div aria-hidden="true" className="halo -right-24 -top-24 h-72 w-72 opacity-70" />
              <p className="relative m-0 text-[13px] font-semibold uppercase tracking-[0.08em] text-sur-sombre">{c.periode}</p>
              <ul className="relative m-0 mt-6 grid list-none grid-cols-1 gap-x-6 gap-y-7 p-0 min-[460px]:grid-cols-2">
                {c.resultats.map((x, i) => (
                  <li key={x.texte} className={i === c.resultats.length - 1 ? "min-[460px]:col-span-2" : ""}>
                    <span className={`block whitespace-nowrap font-titre font-extrabold leading-none tracking-[-0.03em] ${i === c.resultats.length - 1 ? "text-[clamp(2.1rem,4vw,3rem)] text-signature" : "text-[clamp(1.8rem,3vw,2.4rem)]"}`}>
                      {x.valeur}
                    </span>
                    <span className="mt-2 block text-[15px] text-sur-sombre">{x.texte}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Comparaison pub totale / plus gros chantier */}
          <div className="carte mt-4 p-7 min-[900px]:p-9" data-reveal>
            <h3 className="text-titre-s">{c.comparaisonTitre}</h3>
            <div className="mt-6 grid gap-5">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-[15px]">
                  <span className="text-gris">
                    {c.pub.label} <span className="text-[13px]">({c.pub.detail})</span>
                  </span>
                  <span className="font-titre text-[20px] font-extrabold">{c.pub.valeur}</span>
                </div>
                <div className="mt-2 h-4 rounded-pilule bg-brume">
                  <div className="h-4 rounded-pilule bg-gris" style={{ width: `${PART_PUB}%` }} />
                </div>
              </div>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-[15px]">
                  <span className="text-gris">{c.chantier.label}</span>
                  <span className="font-titre text-[20px] font-extrabold">{c.chantier.valeur}</span>
                </div>
                <div className="mt-2 h-4 rounded-pilule bg-signature" />
              </div>
            </div>
          </div>

          {/* Ce qu'on en retient */}
          <div className="mt-12 max-w-[820px]" data-reveal>
            <h3 className="text-titre-m">{c.retenirTitre}</h3>
            <ul className="m-0 mt-6 grid list-none gap-4 p-0">
              {c.retenir.map((x, i) => (
                <li key={x} className="flex items-start gap-4 text-[17px]">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-brume font-titre text-[15px] font-extrabold text-sarcelle">{i + 1}</span>
                  <span className="pt-1">{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Appel final */}
      <section className="section pt-0">
        <div className="conteneur">
          <div className="rounded-[28px] bg-signature px-7 py-14 text-center text-encre min-[860px]:px-16 min-[860px]:py-20" data-reveal>
            <h2 className="mx-auto max-w-[760px] text-titre-l">{t.accueil.final.titre}</h2>
            <p className="m-0 mx-auto mt-5 max-w-[560px] text-intro">{t.accueil.final.texte}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 min-[520px]:flex-row">
              <CalButton className="bouton bouton-sombre">{t.commun.reserver}</CalButton>
              <Link href={chemin(locale, "offre")} className="bouton border border-encre/25 bg-white/40 text-encre hover:bg-white/60">
                {t.commun.voirOffre}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
