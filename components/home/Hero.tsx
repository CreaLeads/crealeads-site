// Extrait du pipeline de Surface Béton : cinq vraies demandes
const ROWS = [
  { who: "Karim", meta: "78310 · il y a 2 h", surface: "140 m²", projet: "Sol de garage", score: 92, hot: true },
  { who: "Sylvie", meta: "91240 · il y a 5 h", surface: "Moins de 50 m²", projet: "Autres surfaces", score: 61, hot: false },
  { who: "Thierry", meta: "78180 · hier", surface: "500 m²", projet: "Un entrepôt", score: 88, hot: true },
  { who: "Nadia", meta: "92320 · hier", surface: "40 m²", projet: "Autres surfaces", score: 54, hot: false },
  { who: "Pascal", meta: "45000 · hier", surface: "260 m²", projet: "Une usine", score: 90, hot: true },
];

const GRID = "grid grid-cols-[1.4fr_.8fr_50px] items-center gap-[10px] px-[15px] py-[11px] min-[521px]:grid-cols-[1.45fr_.78fr_.72fr_54px]";

function Dot() {
  return <i className="inline-block h-[7px] w-[7px] rounded-full bg-resin shadow-[0_0_0_4px_rgba(0,200,150,.13)]" />;
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      {/* Halo vert et reflet, purement décoratifs */}
      <div aria-hidden className="pointer-events-none absolute inset-[-30%_-10%_30%_30%] bg-[radial-gradient(60%_50%_at_70%_35%,rgba(0,200,150,.17),transparent_72%)] blur-[10px]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(104deg,transparent_42%,rgba(233,238,235,.045)_50%,transparent_58%)]" />

      <div className="wrap relative z-[1] py-[clamp(44px,6.5vw,84px)]">
        <div className="grid grid-cols-1 items-center gap-[38px] min-[941px]:grid-cols-[minmax(0,1.03fr)_minmax(0,.97fr)] min-[941px]:gap-[clamp(32px,5vw,62px)]">
          <div>
            <span className="mb-[26px] inline-flex items-center gap-[10px] rounded-full border border-line2 py-[7px] pl-[11px] pr-[14px] text-[13.5px] text-steel">
              <Dot /> Campagnes actives en Île-de-France et Centre-Val de Loire
            </span>
            <h1 className="t-h text-h1">Générer la demande, c&apos;est la moitié du travail.</h1>
            <p className="mt-[22px] max-w-[54ch] text-[clamp(16.5px,1.8vw,19.5px)] leading-[1.52] text-steel">
              L&apos;autre moitié, c&apos;est <b className="font-[650] text-chalk">trier, chiffrer, relancer</b> — et c&apos;est là que les artisans perdent les chantiers. CreaLeads fait les deux : les campagnes qui remplissent le formulaire, et la plateforme qui prend la demande en charge jusqu&apos;au devis envoyé.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-p" href="#questionnaire">Voir ce que ça donne chez moi</a>
              <a className="btn btn-g" href="#preuve">La preuve en chiffres</a>
            </div>
            <p className="mt-[18px] text-[13.5px] text-steel2">
              Trois questions, quarante secondes. Pas de démo de 45 minutes pour savoir si c&apos;est fait pour vous.
            </p>
          </div>

          <div
            className="overflow-hidden rounded-[7px] border border-line2 bg-[linear-gradient(180deg,#182628,#121D1F)] shadow-[0_40px_90px_-40px_#000,0_0_0_1px_rgba(0,0,0,.4)]"
            aria-label="Aperçu du tableau de bord CreaLeads"
          >
            <div className="flex items-center gap-[9px] border-b border-line bg-black/20 px-[15px] py-[13px]">
              <span className="text-[13px] text-steel [font-stretch:92%]">Demandes · Surface Béton</span>
              <span className="ml-auto inline-flex items-center gap-[7px] text-[11.5px] text-resin">
                <Dot /> en direct
              </span>
            </div>
            <div className={`${GRID} border-b border-line text-[11.5px] text-steel2 [font-stretch:88%]`}>
              <span>Contact</span>
              <span>Surface</span>
              <span className="hidden min-[521px]:inline">Projet</span>
              <span className="justify-self-end">Score</span>
            </div>
            {ROWS.map((r, i) => (
              <div
                key={r.who}
                className={`${GRID} row-in border-b border-[rgba(38,56,58,.6)] text-sm`}
                style={{ animationDelay: `${0.1 + i * 0.12}s` }}
              >
                <div>
                  <b className="block text-[14.5px] font-[650]">{r.who}</b>
                  <em className="text-[12.5px] not-italic text-steel2">{r.meta}</em>
                </div>
                <div className="tabular-nums text-steel">{r.surface}</div>
                <div className="hidden tabular-nums text-steel min-[521px]:block">{r.projet}</div>
                <span
                  className={`justify-self-end rounded-[3px] px-2 py-[3px] text-[12.5px] font-bold tabular-nums ${
                    r.hot ? "bg-[rgba(0,200,150,.13)] text-resin" : "bg-[rgba(141,160,159,.14)] text-steel"
                  }`}
                >
                  {r.score}
                </span>
              </div>
            ))}
            <div className="flex items-center gap-[10px] px-[15px] py-[13px] text-[13px] text-steel">
              <span>Triées par date, pas par algorithme opaque.</span>
              <a className="btn btn-g ml-auto !px-[15px] !py-[9px] !text-[13.5px]" href="#plateforme">Voir la suite</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
