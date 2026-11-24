import Questionnaire from "@/components/home/Questionnaire";

export default function QuestionnaireSection() {
  return (
    <section id="questionnaire" className="on-paper pad relative scroll-mt-[66px] border-b border-paperline bg-paper text-paperink">
      <div className="wrap grid grid-cols-1 items-start gap-7 min-[941px]:grid-cols-[minmax(0,.86fr)_minmax(0,1.14fr)] min-[941px]:gap-[clamp(30px,5vw,60px)]">
        <div>
          <p className="kicker text-resin2">Avant de parler d&apos;abonnement</p>
          <h2 className="t-h text-h2">Votre métier, votre zone, votre capacité.</h2>
          <p className="mt-4 max-w-[62ch] text-lead text-papermuted">
            Trois réponses suffisent pour savoir si une campagne a une chance de tenir chez vous — ou si votre marché est trop étroit pour que ça vaille le coup. Les deux réponses existent et je dis laquelle c&apos;est.
          </p>
          <p className="mt-5 text-sm text-papermuted">
            Aucun appel déclenché automatiquement. Vous lisez la lecture de votre situation, et vous décidez ensuite.
          </p>
        </div>
        <Questionnaire />
      </div>
    </section>
  );
}
