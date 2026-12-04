import { PREUVE, OFFRE, euros } from "@/lib/offre";

export const FAQS = [
  {
    q: `Que se passe-t-il si je reçois moins de ${OFFRE.garantieDemandesParMois} demandes qualifiées ?`,
    a: "Le mois suivant est offert. Une demande compte si le numéro répond, si l'adresse est dans votre zone, si le projet démarre dans les 3 mois et si la surface ou le budget est renseigné.",
  },
  {
    q: "Combien coûte la publicité en plus ?",
    a: `Vous la payez directement à Meta, depuis votre propre compte : on ne touche pas à cet argent. Le montant se règle avec vous, selon votre zone et le nombre de chantiers que vous pouvez prendre. Pour notre entreprise, chaque demande a coûté en moyenne ${PREUVE.coutParDemande.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} € de publicité.`,
  },
  {
    q: `Pourquoi un engagement de ${OFFRE.engagementMois} mois ?`,
    a: "Une campagne a besoin de quelques semaines pour trouver les bonnes personnes. Trois mois, c'est le temps de juger sur de vrais résultats.",
  },
  {
    q: "Qui rappelle les clients ?",
    a: "Vous. Les demandes arrivent dans votre tableau de bord avec le nom, la ville, le projet et la surface. Vous choisissez qui rappeler en premier.",
  },
  {
    q: "Il y a des frais pour démarrer ?",
    a: `Aucun. Vous payez ${euros(OFFRE.prixMensuel)} par mois, plus votre budget publicitaire chez Meta. C'est tout.`,
  },
  {
    q: "Vous travaillez avec d'autres métiers ?",
    a: "Non. Uniquement les applicateurs de résine de sol, uniquement en Île-de-France.",
  },
];

export default function Faq() {
  return (
    <section id="questions" className="section relative border-t border-line">
      <div className="wrap grid gap-12 min-[1000px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div data-reveal>
          <p className="kicker">Questions</p>
          <h2 className="t-h mt-5 text-[clamp(36px,4.6vw,60px)] leading-[0.98]">Ce qu&apos;on nous demande avant de signer.</h2>
        </div>
        <div className="faq border-t border-line">
          {FAQS.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="relative flex cursor-pointer items-start justify-between gap-6 py-6 text-[18px] font-semibold leading-snug">
                {f.q}
                <span aria-hidden="true" className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full border border-line2 text-resin transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </summary>
              <p className="max-w-[640px] pb-6 pr-12 text-[16.5px] text-steel">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
