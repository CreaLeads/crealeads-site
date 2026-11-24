// « Ce que CreaLeads fait, et ce qu'il ne fera jamais » : section voulue,
// à garder telle quelle (règles de véracité du site).
const YES = [
  "Les campagnes remplissent votre formulaire avec des demandes de votre zone et de votre métier.",
  "Les demandes arrivent dans une plateforme qui les trie, les note et garde la trace de chaque échange.",
  "L'assistant chiffre le devis à partir de votre catalogue, et vous le relisez avant qu'il sorte.",
  "Le budget publicitaire est sur votre compte, à votre nom. Vous le voyez et vous le coupez.",
];

const NO = [
  "Un chantier signé. La plateforme amène la demande jusqu'au devis — la signature, c'est votre métier, pas un logiciel.",
  "Un nombre de demandes garanti par mois. Ça dépend de votre zone, de votre métier et de votre budget, et ça bouge.",
  "Des rendez-vous posés tout seuls dans votre agenda. Ce n'est pas encore en place, et je ne le vendrai pas avant.",
  "De l'exclusivité sur un département entier à prix d'ami. Dix clients maximum, pour que le suivi soit réel.",
];

function Col({ title, items, mark, markClass }: { title: string; items: string[]; mark: string; markClass: string }) {
  return (
    <div>
      <h3 className="t-h mb-[14px] text-base [font-stretch:100%]">{title}</h3>
      <ul className="m-0 grid list-none gap-[11px] p-0 text-[15px] leading-[1.46] text-steel">
        {items.map((it) => (
          <li key={it} className="grid grid-cols-[17px_1fr] gap-[11px]">
            <span aria-hidden className={`text-[13px] font-extrabold leading-[1.5] ${markClass}`}>{mark}</span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Honesty() {
  return (
    <section className="pad relative !pt-0">
      <div className="wrap">
        <div className="rounded-[6px] border border-line2 bg-ink2 p-[clamp(24px,3.6vw,38px)]">
          <p className="kicker text-resin">À lire avant de signer</p>
          <h2 className="t-h text-[clamp(24px,3.2vw,34px)] leading-[1.03] tracking-[-.022em]">Ce que CreaLeads fait, et ce qu&apos;il ne fera jamais.</h2>
          <div className="mt-[26px] grid grid-cols-1 gap-6 min-[761px]:grid-cols-2 min-[761px]:gap-[clamp(24px,3.4vw,44px)]">
            <Col title="Ce qui est vrai" items={YES} mark="✓" markClass="text-resin" />
            <Col title="Ce que personne ne peut vous promettre" items={NO} mark="✗" markClass="text-steel2" />
          </div>
        </div>
      </div>
    </section>
  );
}
