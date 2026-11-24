export default function Story() {
  return (
    <section className="pad relative">
      <div className="wrap max-w-[860px]">
        <p className="kicker text-resin">Pourquoi j&apos;ai construit ça</p>
        <h2 className="t-h text-h2">Je suis artisan avant d&apos;être éditeur de logiciel.</h2>
        <p className="mt-5 max-w-[62ch] text-[clamp(16.5px,1.8vw,19px)] text-chalk">
          Je dirige Surface Béton, une entreprise de résine et de béton ciré. J&apos;ai testé les agences : elles envoient des contacts dans un Google Sheets, encaissent, et c&apos;est tout. Le Sheets avait un seul avantage, il était clair. Tout le reste était à faire à la main — rappeler, chiffrer, relancer — et c&apos;est exactement là que les chantiers se perdent.
        </p>
        <p className="mt-[18px] max-w-[62ch] text-lead text-steel">
          Alors j&apos;ai construit l&apos;outil pour ma propre boîte : les demandes arrivent dedans, elles sont triées par date d&apos;arrivée, l&apos;assistant sort le devis à partir de mon catalogue de prix, et je sais à tout moment qui attend une réponse. Aujourd&apos;hui je l&apos;ouvre à d&apos;autres entreprises du bâtiment. Avec la même règle que pour moi : ce qui n&apos;est pas vrai n&apos;est pas écrit.
        </p>
      </div>
    </section>
  );
}
