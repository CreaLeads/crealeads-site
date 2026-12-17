import Link from "next/link";
import CalButton from "@/components/ui/CalButton";
import { chemin, type Locale } from "@/lib/i18n";
import type { Messages } from "@/messages/fr";

// Hero : fond clair, halo turquoise qui dérive lentement, pas de vidéo.
// À droite, une carte « app » qui montre la machine : un lead arrive, il est
// recontacté en minutes, le rendez-vous tombe dans l'agenda (exemple).
export default function Hero({ locale, t }: { locale: Locale; t: Messages }) {
  const h = t.accueil.hero;
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="halo -right-[10%] -top-[20%] h-[620px] w-[620px] animate-derive" />
      <div aria-hidden="true" className="halo -bottom-[30%] -left-[15%] h-[460px] w-[460px] animate-derive opacity-60 [animation-delay:-7s]" />

      <div className="conteneur relative grid items-center gap-12 pb-20 pt-12 min-[960px]:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] min-[960px]:gap-16 min-[960px]:pb-28 min-[960px]:pt-20">
        <div className="flex flex-col gap-6">
          <p className="surtitre m-0">{h.surtitre}</p>
          <h1 className="text-titre-xl">
            {h.titre[0]}{" "}
            {/* Le turquoise sur blanc ne passe pas en texte (1,9:1) : il souligne, le texte reste en encre */}
            <span className="bg-[linear-gradient(135deg,rgba(18,209,192,0.45),rgba(21,196,222,0.45))] bg-[length:100%_0.32em] bg-bottom bg-no-repeat [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">
              {h.titre[1]}
            </span>
          </h1>
          <p className="m-0 font-titre text-[clamp(1.15rem,2vw,1.5rem)] font-bold text-encre">{h.baseline}</p>
          <p className="m-0 max-w-[560px] text-intro text-gris">{h.texte}</p>
          <div className="mt-2 flex flex-col gap-3 min-[520px]:flex-row">
            <CalButton className="bouton bouton-principal">{t.commun.reserver}</CalButton>
            <Link href={chemin(locale, "offre")} className="bouton bouton-secondaire">
              {t.commun.voirOffre}
            </Link>
          </div>
        </div>

        <CarteApp t={t} />
      </div>
    </section>
  );
}

function CarteApp({ t }: { t: Messages }) {
  const c = t.accueil.hero.carte;
  return (
    <div className="relative mx-auto w-full max-w-[380px]" aria-label={`${t.commun.exemple} : ${c.titre}, ${c.nom}, ${c.projet}`} role="img">
      <div className="carte overflow-hidden !shadow-flottante">
        <div className="flex items-center justify-between border-b border-filet px-5 py-3.5">
          <span className="flex items-center gap-2 text-[13px] font-semibold text-encre">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signature opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-signature" />
            </span>
            {c.titre}
          </span>
          <span className="rounded-pilule bg-brume px-2.5 py-1 text-[11.5px] font-semibold text-gris">{t.commun.exemple}</span>
        </div>
        <div className="px-5 pb-5 pt-4">
          <p className="m-0 text-[17px] font-semibold text-encre">{c.nom}</p>
          <p className="m-0 text-[14px] text-gris">
            {c.projet} · {c.quand}
          </p>
          <ol className="m-0 mt-5 grid list-none gap-0 p-0">
            {c.etapes.map((e, i) => (
              <li key={e} className="relative flex gap-3 pb-4 last:pb-0">
                {i < c.etapes.length - 1 && <span aria-hidden="true" className="absolute left-[9px] top-6 h-[calc(100%-12px)] w-px bg-filet-fort" />}
                <span aria-hidden="true" className={`mt-0.5 flex h-[19px] w-[19px] flex-none items-center justify-center rounded-full ${i === c.etapes.length - 1 ? "bg-signature" : "border border-filet-fort bg-white"}`}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#06212A" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className={`text-[14.5px] ${i === c.etapes.length - 1 ? "font-semibold text-encre" : "text-gris"}`}>{e}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      {/* Mini-agenda : le créneau posé */}
      <div aria-hidden="true" className="carte relative z-10 -mt-3 ml-auto mr-[-14px] w-[170px] rotate-[2deg] px-4 py-3 !shadow-flottante">
        <p className="m-0 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-gris">{c.agenda}</p>
        <div className="mt-2 grid grid-cols-5 gap-1">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className={`h-5 rounded-[5px] ${i === 6 ? "bg-signature" : "bg-brume"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
