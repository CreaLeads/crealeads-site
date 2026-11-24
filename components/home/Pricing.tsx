import { PRICE_MONTHLY } from "@/lib/site";

export default function Pricing() {
  const cols = [
    {
      t: "Au démarrage, une fois",
      v: <>Le montage</>,
      p: "Audit du marché, création du compte publicitaire, campagnes, visuels, audiences, formulaire, votre catalogue de prix et vos accès. Chiffré après l'audit, selon le catalogue et la présence ou non d'un site.",
    },
    {
      t: "Chaque mois",
      v: (
        <>
          {PRICE_MONTHLY}
          <small className="text-[15px] font-semibold tracking-normal text-papermuted [font-stretch:100%]"> / mois</small>
        </>
      ),
      p: "La plateforme et le suivi : pipeline, assistant devis, relances, ajustement des campagnes. Sans engagement de durée.",
    },
    {
      t: "Chez vous, pas chez moi",
      v: <>Votre budget pub</>,
      p: "Payé directement sur votre compte publicitaire. Calibré sur votre capacité à l'audit, modifiable à tout moment. Je ne le touche pas et je ne prends rien dessus.",
    },
  ];

  return (
    <section id="prix" className="on-paper pad relative scroll-mt-[66px] bg-paper text-paperink">
      <div className="wrap">
        <p className="kicker text-resin2">Le prix</p>
        <h2 className="t-h text-h2">Trois lignes, et rien derrière.</h2>
        <p className="mt-4 max-w-[62ch] text-lead text-papermuted">
          Pas de pourcentage sur vos chantiers, pas de commission au contact, pas d&apos;engagement de douze mois. Vous payez le montage une fois, l&apos;abonnement chaque mois, et votre publicité directement à la plateforme publicitaire.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-[6px] border border-paperline bg-paperline min-[861px]:grid-cols-3">
          {cols.map((c, i) => (
            <div key={c.t} className={`px-[22px] py-[26px] ${i === 1 ? "bg-paper" : "bg-white"}`}>
              <p className="mb-3 text-[13.5px] text-papermuted">{c.t}</p>
              <p className="text-[clamp(26px,3.4vw,34px)] font-extrabold leading-[1.04] tracking-[-.03em] [font-stretch:116%]">{c.v}</p>
              <p className="mt-[13px] text-[14.5px] leading-[1.5] text-papermuted">{c.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
