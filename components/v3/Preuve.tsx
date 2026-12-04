import Counter from "@/components/v3/Counter";
import LeadsDemo from "@/components/v3/LeadsDemo";
import { PREUVE } from "@/lib/offre";

export default function Preuve() {
  return (
    <section id="preuve" className="section relative overflow-hidden border-t border-line">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_20%_10%,rgba(47,224,168,0.08),transparent_70%)]" />
      <div className="wrap relative">
        <div className="max-w-[820px]" data-reveal>
          <p className="kicker">La preuve</p>
          <h2 className="t-h mt-5 text-[clamp(36px,5.4vw,72px)] leading-[0.98]">On l&apos;a d&apos;abord fait pour nous.</h2>
          <p className="mt-6 max-w-[620px] text-[clamp(17px,1.5vw,19px)] text-steel">
            Surface Béton, c&apos;est notre entreprise de résine en Île-de-France. {PREUVE.periode.charAt(0).toUpperCase() + PREUVE.periode.slice(1)}, on a fait tourner exactement ce qu&apos;on vous propose. Voici ce que ça a donné.
          </p>
        </div>

        <ul className="mt-14 grid list-none grid-cols-1 gap-px overflow-hidden rounded-[22px] border border-line bg-line p-0 min-[640px]:grid-cols-2">
          <li className="bg-ink2 p-7 min-[900px]:p-12" data-reveal>
            <p className="num m-0 text-[clamp(56px,8vw,120px)] leading-[0.9]"><Counter value={PREUVE.demandes} /></p>
            <p className="mt-4 text-[16px] text-steel">demandes reçues en 4 mois</p>
          </li>
          <li className="bg-ink2 p-7 min-[900px]:p-12" data-reveal>
            <p className="num m-0 text-[clamp(56px,8vw,120px)] leading-[0.9]"><Counter value={PREUVE.coutParDemande} decimals={2} suffix={" €"} /></p>
            <p className="mt-4 text-[16px] text-steel">de publicité par demande</p>
          </li>
          <li className="bg-ink2 p-7 min-[900px]:p-12" data-reveal>
            <p className="num m-0 text-[clamp(56px,8vw,120px)] leading-[0.9]"><Counter value={PREUVE.chantiersSignes} duration={900} /></p>
            <p className="mt-4 text-[16px] text-steel">chantiers signés</p>
          </li>
          <li className="bg-ink2 p-7 min-[900px]:p-12" data-reveal>
            <p className="num m-0 text-[clamp(44px,6.6vw,100px)] leading-[0.9] text-resin"><Counter value={PREUVE.plusGrosChantier} suffix={" €"} duration={2000} /></p>
            <p className="mt-4 text-[16px] text-steel">HT, le plus gros. Il est parti d&apos;une demande Facebook.</p>
          </li>
        </ul>

        <div className="mt-24 grid items-center gap-12 min-[1000px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] min-[1000px]:gap-16" data-pin>
          <div data-reveal>
            <h3 className="t-h text-[clamp(28px,3.4vw,44px)] leading-[1.02]">Là où vos demandes arrivent.</h3>
            <p className="mt-5 max-w-[460px] text-[17px] text-steel">
              Chaque demande tombe dans votre tableau de bord : le nom, la ville, le projet, la surface. Vous voyez tout de suite qui rappeler en premier.
            </p>
          </div>
          <LeadsDemo />
        </div>
      </div>
    </section>
  );
}
