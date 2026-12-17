import Link from "next/link";
import CalButton from "@/components/ui/CalButton";
import { Coche, ICONES, Icone, TeteDeSection } from "@/components/ui/Blocs";
import { messages } from "@/lib/messages";
import { metaPage } from "@/lib/seo";
import { chemin, type Locale } from "@/lib/i18n";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props) {
  const t = messages(params.locale);
  return metaPage(params.locale, "methode", t.meta.methode.title, t.meta.methode.description);
}

export default function PageMethode({ params }: Props) {
  const { locale } = params;
  const t = messages(locale);
  const m = t.pageMethode;
  const vedettes = m.poles.items.slice(0, 2);
  const renforts = m.poles.items.slice(2);
  // Numérotation des étapes principales (la branche « s'il ne répond pas » n'a pas de numéro)
  let n = 0;

  return (
    <>
      {/* Intro */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="halo -right-[12%] -top-[30%] h-[560px] w-[560px] animate-derive" />
        <div className="conteneur relative max-w-[920px] pb-16 pt-14 min-[900px]:pb-24 min-[900px]:pt-20">
          <p className="surtitre m-0">{m.surtitre}</p>
          <h1 className="mt-5 text-titre-xl">{m.titre}</h1>
          <p className="m-0 mt-6 max-w-[640px] text-intro text-gris">{m.texte}</p>
        </div>
      </section>

      {/* La machine, étape par étape */}
      <section className="section bg-brume">
        <div className="conteneur">
          <TeteDeSection surtitre={m.etapes.surtitre} titre={m.etapes.titre} />
          <ol className="m-0 mt-12 grid max-w-[820px] list-none gap-0 p-0">
            {m.etapes.items.map((e, i) => {
              const branche = "branche" in e && e.branche;
              if (!branche) n += 1;
              const derniere = i === m.etapes.items.length - 1;
              return (
                <li key={e.titre} data-reveal={i * 60} className={`relative flex gap-5 pb-8 last:pb-0 ${branche ? "ml-8 min-[700px]:ml-14" : ""}`}>
                  {!derniere && <span aria-hidden="true" className={`absolute top-12 w-px bg-filet-fort ${branche ? "left-[17px]" : "left-[23px]"} h-[calc(100%-40px)]`} />}
                  {branche ? (
                    <span aria-hidden="true" className="relative mt-1 flex h-9 w-9 flex-none items-center justify-center rounded-full border border-dashed border-sarcelle bg-white text-sarcelle">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4v6h6M20 20v-6h-6M20 9a8 8 0 00-15-2M4 15a8 8 0 0015 2" />
                      </svg>
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className={`relative flex h-12 w-12 flex-none items-center justify-center rounded-full font-titre text-[18px] font-extrabold ${e.vous ? "bg-encre text-white" : "bg-signature text-encre"}`}
                    >
                      {n}
                    </span>
                  )}
                  <div className={`carte flex-1 p-5 min-[700px]:p-6 ${branche ? "border-dashed !shadow-none" : ""}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-titre-s">{e.titre}</h3>
                      {!branche && (
                        <span className={`rounded-pilule px-2.5 py-1 text-[12px] font-semibold ${e.vous ? "bg-encre text-white" : "bg-brume text-sarcelle"}`}>
                          {e.vous ? m.etapes.vous : m.etapes.nous}
                        </span>
                      )}
                    </div>
                    <p className="m-0 mt-2 text-[16px] text-gris">{e.texte}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* La vitesse de réponse */}
      <section className="section overflow-hidden bg-profond text-white">
        <div className="conteneur relative">
          <div aria-hidden="true" className="halo -right-40 -top-32 h-[480px] w-[480px] opacity-70" />
          <div className="relative grid gap-12 min-[960px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[960px]:gap-16">
            <div data-reveal>
              <p className="m-0 inline-flex items-center gap-2.5 text-[14px] font-semibold text-signature">
                <span className="h-2 w-2 rounded-full bg-signature" />
                {m.vitesse.surtitre}
              </p>
              <h2 className="mt-5 text-titre-l">{m.vitesse.titre}</h2>
              <p className="m-0 mt-6 text-intro text-sur-sombre">{m.vitesse.texte}</p>
            </div>
            <div className="grid gap-4" data-reveal>
              <div className="rounded-carte border border-white/10 p-6">
                <p className="m-0 text-[13px] font-semibold uppercase tracking-[0.08em] text-sur-sombre">{m.vitesse.sans.titre}</p>
                <ul className="m-0 mt-4 grid list-none gap-3 p-0">
                  {m.vitesse.sans.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[16px] text-sur-sombre">
                      <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-sur-sombre" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-carte bg-white p-6 text-encre">
                <p className="m-0 text-[13px] font-semibold uppercase tracking-[0.08em] text-sarcelle">{m.vitesse.avec.titre}</p>
                <ul className="m-0 mt-4 grid list-none gap-3 p-0">
                  {m.vitesse.avec.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[16px] font-medium">
                      <Coche />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Les 4 pôles en détail */}
      <section className="section">
        <div className="conteneur">
          <TeteDeSection surtitre={m.poles.surtitre} titre={m.poles.titre} />
          <div className="mt-12 grid gap-4 min-[900px]:grid-cols-2">
            {vedettes.map((p, i) => (
              <article key={p.nom} data-reveal={i * 100} className="relative overflow-hidden rounded-carte bg-encre p-7 text-white min-[900px]:p-9">
                <div aria-hidden="true" className="halo -right-24 -top-24 h-72 w-72 opacity-70" />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-signature text-encre">
                  <Icone d={ICONES[p.nom as keyof typeof ICONES]} />
                </span>
                <h3 className="relative mt-7 flex items-center gap-3 text-titre-m">
                  {p.nom}
                  {"tag" in p && p.tag ? <span className="rounded-pilule bg-white/10 px-2.5 py-1 font-sans text-[13px] font-semibold text-signature">{p.tag}</span> : null}
                </h3>
                <p className="relative m-0 mt-2 text-[17px] font-semibold text-signature">{p.role}</p>
                <ul className="relative m-0 mt-6 grid list-none gap-3 p-0">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[16px] text-sur-sombre">
                      <Coche />
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-4 grid gap-4 min-[900px]:grid-cols-2">
            {renforts.map((p, i) => (
              <article key={p.nom} data-reveal={i * 100} className="carte p-6 min-[900px]:p-7">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-brume text-sarcelle">
                    <Icone d={ICONES[p.nom as keyof typeof ICONES]} />
                  </span>
                  <div>
                    <h3 className="text-titre-s">{p.nom}</h3>
                    <p className="m-0 text-[15px] font-semibold text-sarcelle">{p.role}</p>
                  </div>
                </div>
                <ul className="m-0 mt-5 grid list-none gap-2.5 p-0">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[16px] text-gris">
                      <Coche />
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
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
