import CalButton from "@/components/ui/CalButton";
import { Coche } from "@/components/ui/Blocs";
import Formulaire from "@/components/contact/Formulaire";
import Assistant from "@/components/contact/Assistant";
import { messages } from "@/lib/messages";
import { metaPage } from "@/lib/seo";
import { CONTACT } from "@/lib/site";
import { chemin, type Locale } from "@/lib/i18n";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props) {
  const t = messages(params.locale);
  return metaPage(params.locale, "contact", t.meta.contact.title, t.meta.contact.description);
}

export default function PageContact({ params }: Props) {
  const { locale } = params;
  const t = messages(locale);
  const c = t.pageContact;

  return (
    <>
      {/* Intro */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="halo -right-[12%] -top-[30%] h-[560px] w-[560px] animate-derive" />
        <div className="conteneur relative max-w-[920px] pb-12 pt-14 min-[900px]:pb-16 min-[900px]:pt-20">
          <p className="surtitre m-0">{c.surtitre}</p>
          <h1 className="mt-5 text-titre-xl">{c.titre}</h1>
          <p className="m-0 mt-6 max-w-[640px] text-intro text-gris">{c.texte}</p>
        </div>
      </section>

      {/* Réserver + formulaire */}
      <section className="pb-16 min-[900px]:pb-24">
        <div className="conteneur grid gap-4 min-[960px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="relative overflow-hidden rounded-carte bg-encre p-7 text-white min-[900px]:p-9">
            <div aria-hidden="true" className="halo -right-24 -top-24 h-72 w-72 opacity-70" />
            <h2 className="relative text-titre-m">{c.reserver.titre}</h2>
            <p className="relative m-0 mt-4 text-[16.5px] text-sur-sombre">{c.reserver.texte}</p>
            <ul className="relative m-0 mt-6 grid list-none gap-3 p-0">
              {c.reserver.points.map((p) => (
                <li key={p} className="flex gap-3 text-[16px] text-white">
                  <Coche />
                  {p}
                </li>
              ))}
            </ul>
            <CalButton className="bouton bouton-principal relative mt-8 w-full min-[520px]:w-auto">{t.commun.reserver}</CalButton>
            <div className="relative mt-10 border-t border-white/10 pt-6">
              <p className="m-0 text-[13px] font-semibold uppercase tracking-[0.08em] text-sur-sombre">{c.email.titre}</p>
              <p className="m-0 mt-2 text-[15px] text-sur-sombre">{c.email.texte}</p>
              <a href={`mailto:${CONTACT.email}`} className="mt-2 inline-block break-all text-[16px] font-semibold text-signature underline-offset-4 hover:underline">
                {CONTACT.email}
              </a>
            </div>
          </div>

          <div id="formulaire" className="carte scroll-mt-28 p-6 min-[900px]:p-9">
            <h2 className="text-titre-m">{c.formulaire.titre}</h2>
            <p className="m-0 mb-6 mt-2 text-[16px] text-gris">{c.formulaire.texte}</p>
            <Formulaire t={c.formulaire} lienConfidentialite="/politique-de-confidentialite" />
          </div>
        </div>
      </section>

      {/* Assistant d'orientation */}
      <section className="section bg-brume">
        <div className="conteneur grid items-center gap-10 min-[960px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] min-[960px]:gap-16">
          <div>
            <p className="surtitre m-0">{c.assistant.nom}</p>
            <h2 className="mt-5 text-titre-l">{c.assistant.titre}</h2>
          </div>
          <div className="min-h-[360px] min-[960px]:min-h-[420px]">
            <Assistant t={c.assistant} reserver={t.commun.reserver} lienOffre={chemin(locale, "offre")} />
          </div>
        </div>
      </section>
    </>
  );
}
