import HeroVideo from "@/components/v3/HeroVideo";
import { CAL_URL, PREUVE, euros } from "@/lib/offre";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Halo et sol en résine polie, décoratifs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_76%_38%,rgba(47,224,168,0.18),transparent_70%),radial-gradient(40%_30%_at_15%_105%,rgba(47,224,168,0.08),transparent_70%)]" />
      <div aria-hidden="true" className="resin-floor -bottom-[300px] hidden min-[900px]:block" />
      <div aria-hidden="true" className="resin-sheen bottom-[150px] left-[44%] hidden w-[620px] min-[900px]:block" />

      <div className="relative grid min-[900px]:wrap min-[900px]:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] min-[900px]:items-center min-[900px]:gap-12 min-[900px]:pb-20 min-[900px]:pt-12">
        {/* Vidéo : pleine largeur en haut sur mobile, dans un téléphone sur ordinateur */}
        <div className="relative h-[clamp(360px,52vh,460px)] min-[900px]:order-2 min-[900px]:flex min-[900px]:h-auto min-[900px]:justify-center">
          <div className="relative h-full w-full overflow-hidden min-[900px]:h-[600px] min-[900px]:w-[292px] min-[900px]:rounded-[46px] min-[900px]:bg-[linear-gradient(160deg,#2A3B37,#0F1816)] min-[900px]:p-[10px] min-[900px]:shadow-[0_60px_120px_-40px_#000,0_0_0_1px_rgba(236,242,239,0.08),0_0_80px_rgba(47,224,168,0.18)]">
            <div className="relative h-full w-full overflow-hidden min-[900px]:rounded-[37px]">
              <HeroVideo />
            </div>
          </div>
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink min-[900px]:hidden" />
        </div>

        <div className="wrap relative -mt-16 flex flex-col gap-6 min-[900px]:mt-0 min-[900px]:gap-6 min-[900px]:p-0">
          <p className="kicker">Pour les applicateurs de résine de sol en Île-de-France</p>
          <h1 className="t-h text-[clamp(38px,5.2vw,76px)] leading-[0.98]">
            Des clients qui veulent un sol en résine. <span className="text-resin">Chaque semaine.</span>
          </h1>
          <p className="max-w-[560px] text-[clamp(17px,1.5vw,20px)] leading-[1.5] text-steel">
            On trouve les gens qui ont un projet de sol en résine près de chez vous. Vous n&apos;avez plus qu&apos;à rappeler et signer.
          </p>
          <div className="flex flex-col gap-3 min-[520px]:flex-row">
            <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-p">
              Réserver 20 min
            </a>
            <a href="#rappel" className="btn btn-g">
              Être rappelé
            </a>
          </div>
          <ul className="mt-2 grid list-none grid-cols-2 gap-x-8 gap-y-4 border-t border-line p-0 pt-6 min-[640px]:grid-cols-3 min-[900px]:mt-4">
            <li>
              <p className="num m-0 text-[clamp(26px,2.6vw,34px)] leading-none">{PREUVE.demandes}</p>
              <p className="mt-1.5 text-[13.5px] text-steel">demandes reçues</p>
            </li>
            <li className="hidden min-[640px]:block">
              <p className="num m-0 text-[clamp(26px,2.6vw,34px)] leading-none">10,70&nbsp;€</p>
              <p className="mt-1.5 text-[13.5px] text-steel">de pub par demande</p>
            </li>
            <li>
              <p className="num m-0 text-[clamp(26px,2.6vw,34px)] leading-none text-resin">{euros(PREUVE.plusGrosChantier)}</p>
              <p className="mt-1.5 text-[13.5px] text-steel">HT, le plus gros chantier signé</p>
            </li>
          </ul>
          <p className="text-[13px] text-steel2">
            Sur notre propre entreprise de résine, {PREUVE.periode}.
          </p>
        </div>
      </div>
    </section>
  );
}
