import CalButton from "@/components/ui/CalButton";
import { Coche, Faq, Icone, TeteDeSection } from "@/components/ui/Blocs";
import { messages } from "@/lib/messages";
import { metaPage } from "@/lib/seo";
import type { Locale } from "@/lib/i18n";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props) {
  const t = messages(params.locale);
  return metaPage(params.locale, "offre", t.meta.offre.title, t.meta.offre.description);
}

// Icônes du stack de valeur, dans l'ordre des items
const ICONES_STACK = [
  "M3 11l18-8-8 18-2-8-8-2z", // pub
  "M7 2h10a1 1 0 011 1v18a1 1 0 01-1 1H7a1 1 0 01-1-1V3a1 1 0 011-1zM11 18h2", // app
  "M13 2L4 14h7l-1 8 9-12h-7l1-8z", // réponse rapide
  "M8 2v4M16 2v4M3 9h18M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2zM9 15l2 2 4-4", // agenda
  "M4 5h16v14H4zM10 9l5 3-5 3V9z", // vidéo
];

export default function PageOffre({ params }: Props) {
  const { locale } = params;
  const t = messages(locale);
  const o = t.pageOffre;
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: o.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.r } })),
  };

  return (
    <>
      {/* Promesse */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="halo -right-[12%] -top-[30%] h-[560px] w-[560px] animate-derive" />
        <div className="conteneur relative max-w-[920px] pb-16 pt-14 min-[900px]:pb-24 min-[900px]:pt-20">
          <p className="surtitre m-0">{o.surtitre}</p>
          <h1 className="mt-5 text-titre-xl">{o.titre}</h1>
          <p className="m-0 mt-5 font-titre text-[clamp(1.2rem,2.2vw,1.6rem)] font-bold">
            <span className="bg-[linear-gradient(135deg,rgba(18,209,192,0.45),rgba(21,196,222,0.45))] bg-[length:100%_0.32em] bg-bottom bg-no-repeat">{o.sousTitre}</span>
          </p>
          <p className="m-0 mt-6 max-w-[620px] text-intro text-gris">{o.texte}</p>
          <div className="mt-8">
            <CalButton className="bouton bouton-principal">{t.commun.reserver}</CalButton>
          </div>
        </div>
      </section>

      {/* Stack de valeur */}
      <section className="section bg-brume">
        <div className="conteneur">
          <TeteDeSection surtitre={o.stack.surtitre} titre={o.stack.titre} />
          <ol className="m-0 mt-12 grid list-none gap-4 p-0 min-[800px]:grid-cols-2">
            {o.stack.items.map((it, i) => (
              <li key={it.titre} data-reveal={i * 70} className={`carte flex gap-5 p-6 min-[800px]:p-7 ${i === o.stack.items.length - 1 ? "min-[800px]:col-span-2" : ""}`}>
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-signature text-encre">
                  <Icone d={ICONES_STACK[i]} />
                </span>
                <div>
                  <h3 className="text-titre-s">{it.titre}</h3>
                  <p className="m-0 mt-2 text-[16px] text-gris">{it.texte}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Prix : un seul bloc */}
      <section className="section">
        <div className="conteneur grid items-center gap-10 min-[960px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] min-[960px]:gap-16">
          <TeteDeSection surtitre={o.prix.surtitre} titre={o.prix.titre} />
          <div className="relative overflow-hidden rounded-[28px] bg-encre p-8 text-white min-[700px]:p-11" data-reveal>
            <div aria-hidden="true" className="halo -right-24 -top-28 h-80 w-80 opacity-80" />
            <p className="relative m-0 flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="whitespace-nowrap font-titre text-[clamp(2.6rem,7vw,4.75rem)] font-extrabold leading-none tracking-[-0.03em]">{o.prix.montant}</span>
              <span className="text-[19px] font-semibold text-sur-sombre">{o.prix.parMois}</span>
            </p>
            <ul className="relative m-0 mt-8 grid list-none gap-3 p-0">
              {o.prix.points.map((p) => (
                <li key={p} className="flex gap-3 text-[17px] font-medium">
                  <Coche />
                  {p}
                </li>
              ))}
            </ul>
            <p className="relative m-0 mt-7 border-t border-white/10 pt-6 text-[15px] leading-relaxed text-sur-sombre">{o.prix.budget}</p>
            <CalButton className="bouton bouton-principal relative mt-8 w-full min-[520px]:w-auto">{t.commun.reserver}</CalButton>
          </div>
        </div>
      </section>

      {/* Garantie encadrée */}
      <section className="section pt-0">
        <div className="conteneur">
          <div className="rounded-[28px] border-2 border-signature bg-white p-5 shadow-halo min-[400px]:p-8 min-[860px]:p-14" data-reveal>
            <div className="grid gap-10 min-[960px]:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] min-[960px]:gap-14">
              <div className="min-w-0">
                <p className="surtitre m-0">{o.garantie.surtitre}</p>
                <h2 className="mt-4 text-titre-l">{o.garantie.titre}</h2>
                <p className="m-0 mt-5 text-intro text-encre">{o.garantie.condition}</p>
              </div>
              <div className="rounded-carte bg-brume p-6">
                <p className="m-0 font-semibold">{o.garantie.definitionTitre}</p>
                <ul className="m-0 mt-4 grid list-none gap-3 p-0">
                  {o.garantie.definition.map((d) => (
                    <li key={d} className="flex gap-3 text-[16px] text-gris">
                      <Coche />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rareté */}
      <section className="section overflow-hidden bg-profond text-white">
        <div className="conteneur relative max-w-[880px] text-center" data-reveal>
          <div aria-hidden="true" className="halo left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 opacity-60" />
          <h2 className="relative text-titre-l">{o.rarete.titre}</h2>
          <p className="relative m-0 mx-auto mt-5 max-w-[620px] text-intro text-sur-sombre">{o.rarete.texte}</p>
          <div className="relative mt-8">
            <CalButton className="bouton bouton-principal">{t.commun.reserver}</CalButton>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="section">
        <div className="conteneur grid gap-10 min-[960px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] min-[960px]:gap-16">
          <TeteDeSection surtitre={o.faq.surtitre} titre={o.faq.titre} />
          <div data-reveal>
            <Faq items={o.faq.items} />
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
