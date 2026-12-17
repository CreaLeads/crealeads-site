import Link from "next/link";
import CalButton from "@/components/ui/CalButton";
import { Coche, Faq, ICONES, Icone, TeteDeSection } from "@/components/ui/Blocs";
import { chemin, type Locale } from "@/lib/i18n";
import type { Messages } from "@/messages/fr";

type P = { locale: Locale; t: Messages };

// Bande de preuve : trois chiffres, juste sous le hero
export function Preuves({ t }: P) {
  return (
    <section aria-label="Preuves" className="border-y border-filet bg-brume">
      <div className="conteneur">
      <ul className="m-0 grid list-none grid-cols-1 divide-y divide-filet p-0 min-[760px]:grid-cols-3 min-[760px]:divide-x min-[760px]:divide-y-0">
        {t.accueil.preuves.map((p, i) => (
          <li key={p.texte} className="flex flex-col gap-1 py-7 min-[760px]:px-8 min-[760px]:first:pl-0" data-reveal={i * 80}>
            <span className="whitespace-nowrap font-titre text-[clamp(1.9rem,3.4vw,2.5rem)] font-extrabold leading-none tracking-[-0.03em] text-encre">{p.valeur}</span>
            <span className="text-[15.5px] text-gris">{p.texte}</span>
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
}

// Les quatre pôles : Acquisition et CreaFlow au centre, CreaMotion et CreaWeb en renfort
export function Poles({ t }: P) {
  const p = t.accueil.poles;
  const vedettes = p.items.filter((i) => i.vedette);
  const renforts = p.items.filter((i) => !i.vedette);
  return (
    <section className="section">
      <div className="conteneur">
        <TeteDeSection surtitre={p.surtitre} titre={p.titre} />
        <div className="mt-12 grid gap-4 min-[860px]:grid-cols-2">
          {vedettes.map((it, i) => (
            <article key={it.nom} data-reveal={i * 100} className="relative overflow-hidden rounded-carte bg-encre p-7 text-white min-[860px]:p-9">
              <div aria-hidden="true" className="halo -right-24 -top-24 h-72 w-72 opacity-70" />
              <div className="relative flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-signature text-encre">
                  <Icone d={ICONES[it.nom as keyof typeof ICONES]} />
                </span>
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-sur-sombre">{p.vedette}</span>
              </div>
              <h3 className="relative mt-8 flex items-center gap-3 text-titre-m">
                {it.nom}
                {"tag" in it && it.tag ? <span className="rounded-pilule bg-white/10 px-2.5 py-1 font-sans text-[13px] font-semibold text-signature">{it.tag}</span> : null}
              </h3>
              <p className="relative m-0 mt-3 max-w-[440px] text-[17px] text-sur-sombre">{it.texte}</p>
            </article>
          ))}
        </div>
        <div className="mt-4 grid gap-4 min-[860px]:grid-cols-2">
          {renforts.map((it, i) => (
            <article key={it.nom} data-reveal={i * 100} className="carte flex items-start gap-5 p-6 min-[860px]:p-7">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-brume text-sarcelle">
                <Icone d={ICONES[it.nom as keyof typeof ICONES]} />
              </span>
              <div>
                <p className="m-0 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-gris">{p.support}</p>
                <h3 className="mt-1 text-titre-s">{it.nom}</h3>
                <p className="m-0 mt-1.5 text-[16px] text-gris">{it.texte}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// Résumé de l'offre, avec lien vers la page Offre
export function OffreResume({ locale, t }: P) {
  const o = t.accueil.offre;
  return (
    <section className="section bg-brume">
      <div className="conteneur grid items-center gap-10 min-[960px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[960px]:gap-16">
        <TeteDeSection surtitre={o.surtitre} titre={o.titre} />
        <div className="carte p-7 min-[700px]:p-9" data-reveal>
          <p className="m-0 flex items-baseline gap-2">
            <span className="whitespace-nowrap font-titre text-[clamp(2.5rem,5vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em]">{o.prix}</span>
            <span className="text-[18px] font-semibold text-gris">{o.parMois}</span>
          </p>
          <p className="m-0 mt-2 text-[16px] font-semibold text-sarcelle">{o.sansSetup}</p>
          <ul className="m-0 mt-7 grid list-none gap-3 p-0">
            {o.inclus.map((i) => (
              <li key={i} className="flex gap-3 text-[16px]">
                <Coche />
                {i}
              </li>
            ))}
          </ul>
          <Link href={chemin(locale, "offre")} className="bouton bouton-sombre mt-8 w-full min-[520px]:w-auto">
            {o.lien}
          </Link>
        </div>
      </div>
    </section>
  );
}

// SurfaceBéton, le labo terrain (aucun client tiers nommé)
export function Labo({ t }: P) {
  const l = t.accueil.labo;
  return (
    <section className="section">
      <div className="conteneur">
        <div className="relative overflow-hidden rounded-[28px] border border-filet bg-white p-5 min-[400px]:p-7 min-[860px]:p-14" data-reveal>
          <div aria-hidden="true" className="halo -left-32 -top-40 h-96 w-96 opacity-60" />
          <div className="relative grid gap-10 min-[960px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[960px]:items-end">
            <div className="flex min-w-0 flex-col gap-4">
              <p className="surtitre m-0">{l.surtitre}</p>
              <h2 className="text-titre-l">{l.titre}</h2>
              <p className="m-0 text-intro text-gris">{l.texte}</p>
            </div>
            <div className="min-w-0">
              <p className="m-0 mb-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-gris">{l.periode}</p>
              <ul className="m-0 grid list-none gap-px overflow-hidden rounded-carte border border-filet bg-filet p-0">
                {l.chiffres.map((c) => (
                  <li key={c.texte} className="flex items-baseline justify-between gap-3 bg-white px-4 py-4 min-[400px]:gap-4 min-[400px]:px-5">
                    <span className="min-w-0 text-[15px] text-gris">{c.texte}</span>
                    <span className="whitespace-nowrap font-titre text-[20px] font-extrabold tracking-[-0.02em] text-encre min-[400px]:text-[24px]">{c.valeur}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Garantie mise en avant, avec la condition et la rareté
export function Garantie({ t }: P) {
  const g = t.accueil.garantie;
  return (
    <section className="section overflow-hidden bg-profond text-white">
      <div className="conteneur relative">
        <div aria-hidden="true" className="halo -right-40 -top-24 h-[480px] w-[480px] opacity-70" />
        <div className="relative max-w-[880px]" data-reveal>
          <p className="m-0 inline-flex items-center gap-2.5 text-[14px] font-semibold text-signature">
            <span className="h-2 w-2 rounded-full bg-signature" />
            {g.surtitre}
          </p>
          <h2 className="mt-5 text-titre-l">{g.titre}</h2>
          <p className="m-0 mt-6 max-w-[640px] text-intro text-sur-sombre">{g.condition}</p>
          <p className="m-0 mt-8 inline-flex items-center gap-3 rounded-pilule border border-white/15 px-5 py-3 text-[16px] font-semibold">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-signature" />
            {g.rarete}
          </p>
        </div>
      </div>
    </section>
  );
}

export function FaqCourte({ t }: P) {
  const f = t.accueil.faq;
  return (
    <section className="section">
      <div className="conteneur grid gap-10 min-[960px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] min-[960px]:gap-16">
        <TeteDeSection surtitre={f.surtitre} titre={f.titre} />
        <div data-reveal>
          <Faq items={f.items} />
        </div>
      </div>
    </section>
  );
}

export function AppelFinal({ locale, t }: P) {
  const f = t.accueil.final;
  return (
    <section className="section pt-0">
      <div className="conteneur">
        <div className="relative overflow-hidden rounded-[28px] bg-signature px-7 py-14 text-center text-encre min-[860px]:px-16 min-[860px]:py-20" data-reveal>
          <h2 className="mx-auto max-w-[760px] text-titre-l">{f.titre}</h2>
          <p className="m-0 mx-auto mt-5 max-w-[560px] text-intro">{f.texte}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 min-[520px]:flex-row">
            <CalButton className="bouton bouton-sombre">{t.commun.reserver}</CalButton>
            <Link href={chemin(locale, "offre")} className="bouton border border-encre/25 bg-white/40 text-encre hover:bg-white/60">
              {t.commun.voirOffre}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
