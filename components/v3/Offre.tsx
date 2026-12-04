import CalButton from "@/components/v3/CalButton";
import { DEMANDE_QUALIFIEE, OFFRE, euros } from "@/lib/offre";

export default function Offre() {
  return (
    <section id="offre" className="section relative overflow-hidden border-t border-line">
      <div aria-hidden="true" className="resin-floor -bottom-[380px] opacity-70" />
      <div aria-hidden="true" className="resin-sheen bottom-[120px] left-[30%] w-[520px]" />
      <div className="wrap relative">
        <div className="max-w-[860px]" data-reveal>
          <p className="kicker">L&apos;offre</p>
          <h2 className="t-h mt-5 text-[clamp(36px,5.4vw,72px)] leading-[0.98]">
            {OFFRE.garantieDemandesParMois} demandes qualifiées par mois. <span className="text-resin">Sinon, le mois suivant est offert.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-4 min-[1000px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="flex flex-col rounded-[22px] border border-line2 bg-ink2/90 p-7 backdrop-blur-sm min-[900px]:p-10" data-reveal>
            <p className="text-[15px] text-steel">L&apos;abonnement</p>
            <p className="num mt-3 text-[clamp(60px,8vw,104px)] leading-[0.9]">
              {euros(OFFRE.prixMensuel)}
              <span className="ml-2 font-sans text-[20px] font-semibold tracking-normal text-steel">/ mois</span>
            </p>
            <ul className="mt-8 grid list-none gap-3 p-0 text-[17px]">
              <li className="flex gap-3"><Coche />Aucun frais de mise en route.</li>
              <li className="flex gap-3"><Coche />Engagement de {OFFRE.engagementMois} mois.</li>
              <li className="flex gap-3"><Coche />Le budget publicitaire est en plus, payé directement à Meta depuis votre compte.</li>
            </ul>
            <div className="mt-auto flex flex-col gap-3 pt-10 min-[520px]:flex-row">
              <CalButton className="btn btn-p">Réserver 20 min</CalButton>
              <a href="#rappel" className="btn btn-g">Être rappelé</a>
            </div>
          </div>

          <div className="rounded-[22px] border border-resin/50 bg-[linear-gradient(160deg,rgba(47,224,168,0.12),rgba(19,32,29,0.85))] p-7 min-[900px]:p-10" data-reveal>
            <p className="text-[15px] text-steel">La garantie</p>
            <p className="t-h mt-3 text-[clamp(26px,2.8vw,36px)] leading-[1.05]">
              Moins de {OFFRE.garantieDemandesParMois} demandes qualifiées dans le mois ? Le mois suivant ne vous coûte rien.
            </p>
            <p className="mt-8 text-[16px] font-semibold">Une demande est qualifiée quand :</p>
            <ol className="mt-4 grid list-none gap-3 p-0">
              {DEMANDE_QUALIFIEE.map((c, i) => (
                <li key={c} className="flex items-start gap-3 text-[16.5px] text-chalk">
                  <span className="num flex h-7 w-7 flex-none items-center justify-center rounded-full bg-resin/15 text-[13px] text-resin">{i + 1}</span>
                  {c}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function Coche() {
  return (
    <svg className="mt-1 flex-none text-resin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}
