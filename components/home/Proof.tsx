// Les seuls chiffres autorisés : ils sont vrais et vérifiables
const STATS = [
  { n: "245", k: "demandes de chantier reçues et traitées dans la plateforme" },
  { n: "17", k: "prestations au catalogue, avec mes prix unitaires" },
  { n: "3", k: "entreprises du bâtiment équipées à ce jour" },
  { n: "2", k: "régions couvertes par les campagnes en cours" },
];

export default function Proof() {
  return (
    <section id="preuve" className="on-paper pad relative scroll-mt-[66px] bg-paper text-paperink">
      <div className="wrap">
        <p className="kicker text-resin2">La preuve</p>
        <h2 className="t-h text-h2">Le premier client de CreaLeads, c&apos;est mon entreprise.</h2>
        <p className="mt-4 max-w-[62ch] text-lead text-papermuted">
          Tout ce qui est décrit au-dessus tourne sur Surface Béton depuis le début. Pas une démo : mes vraies demandes, mon vrai catalogue de prix, mes vrais devis. Quand quelque chose ne marche pas, c&apos;est moi qui le prends dans les dents en premier.
        </p>

        <div className="mt-[30px] grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-px overflow-hidden rounded-[6px] border border-paperline bg-paperline">
          {STATS.map((s) => (
            <div key={s.n} className="bg-paper px-[18px] py-5">
              <div className="text-[clamp(30px,4.4vw,44px)] font-extrabold leading-none tracking-[-.034em] tabular-nums [font-stretch:118%]">{s.n}</div>
              <div className="mt-[9px] text-[13.5px] leading-[1.35] text-papermuted">{s.k}</div>
            </div>
          ))}
        </div>

        <figure className="m-0 mt-[30px] rounded-[5px] border border-l-[3px] border-paperline border-l-resin2 bg-white px-6 py-[22px]">
          <blockquote className="m-0 text-[clamp(16.5px,1.9vw,19px)] font-[520] leading-[1.5]">
            Le tableur était simple, mais il était clair et efficace. Je voulais retrouver cette efficacité dans une application — sinon elle ne sert à rien.
          </blockquote>
          <figcaption className="mt-[14px] text-[13.5px] text-papermuted">Enzo Wagner, dirigeant de Surface Béton et fondateur de CreaLeads</figcaption>
        </figure>
      </div>
    </section>
  );
}
