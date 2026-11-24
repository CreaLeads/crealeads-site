export const FAQS = [
  {
    q: "J'ai déjà un logiciel de devis. Je dois en changer ?",
    a: "Non. Beaucoup d'artisans me le disent, et c'est légitime. Vous pouvez continuer à éditer vos devis où vous voulez : l'intérêt de la plateforme, c'est ce qui se passe avant et après — la demande qui arrive, le chiffrage préparé, le suivi et les relances. L'assistant devis est là si vous voulez gagner du temps dessus, pas pour remplacer vos habitudes de force.",
  },
  {
    q: "Qu'est-ce qui vous distingue d'une agence classique ?",
    a: "Une agence vous livre des contacts et s'arrête là. Ce que je vends, c'est la plateforme où ces contacts atterrissent et deviennent des devis suivis. Et je la fais tourner sur ma propre entreprise de résine avant de la vendre à qui que ce soit, ce qui fait que je connais le métier d'en bas — les prix au mètre carré, les visites, les clients qui ne rappellent pas.",
  },
  {
    q: "Pourquoi le budget publicitaire n'est pas inclus ?",
    a: "Parce qu'inclus, il devient opaque : vous ne savez plus ce qui part en publicité et ce qui part en honoraires. Sur votre propre compte, vous voyez chaque euro dépensé, chaque demande qu'il a produite, et vous pouvez tout couper sans me demander la permission.",
  },
  {
    q: "Combien de demandes je vais recevoir ?",
    a: "Je ne peux pas vous le promettre avant l'audit, et quiconque vous donne un chiffre au téléphone sans connaître votre zone vous raconte une histoire. Ce que je peux faire, c'est regarder votre métier et votre département, vous dire ce que ça coûte d'obtenir une demande chez vous, et calibrer le budget sur le nombre de chantiers que vous pouvez réellement absorber.",
  },
  {
    q: "Et si ça ne marche pas ?",
    a: "Pas d'engagement de durée : vous arrêtez l'abonnement. Avant ça, l'audit sert précisément à éviter de démarrer une campagne qui ne tiendra pas — si votre marché est trop étroit ou trop cher, je préfère vous le dire à l'audit que de vous facturer trois mois pour rien.",
  },
  {
    q: "Vous travaillez avec combien d'entreprises ?",
    a: "Trois aujourd'hui, dix au maximum. Au-delà, le suivi devient un formulaire de support et je n'ai aucune envie de vendre ça. Si je suis complet sur votre métier et votre zone, je le dis à l'audit.",
  },
];

export default function Faq() {
  return (
    <section className="pad relative">
      <div className="wrap max-w-[900px]">
        <p className="kicker text-resin">Questions</p>
        <h2 className="t-h text-h2">Ce qu&apos;on me demande à chaque appel.</h2>
        <div className="faq mt-[30px] border-t border-line">
          {FAQS.map((f) => (
            <details key={f.q} className="border-b border-line">
              <summary className="relative cursor-pointer py-[19px] pr-10 text-[16.5px] font-[650] leading-[1.4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-resin">
                {f.q}
              </summary>
              <div className="max-w-[72ch] pb-5 pr-11 text-[15.5px] text-steel">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
