const OUI = [
  "Vous posez des sols en résine en Île-de-France.",
  "Vous pouvez prendre plus de chantiers dans les mois qui viennent.",
  "Vous rappelez vos demandes dans la journée.",
  "Vous préférez des clients qui viennent à vous plutôt que de les chercher.",
];

const NON = [
  "Vous travaillez hors d'Île-de-France.",
  "Vous faites un autre métier que la résine de sol.",
  "Vous n'avez pas le temps de rappeler vos demandes.",
  "Vous voulez payer au contact, sans engagement.",
];

export default function PourQui() {
  return (
    <section className="section relative border-t border-line">
      <div className="wrap">
        <div className="max-w-[780px]" data-reveal>
          <p className="kicker">Pour qui</p>
          <h2 className="t-h mt-5 text-[clamp(36px,5.4vw,72px)] leading-[0.98]">On ne travaille qu&apos;avec des applicateurs de résine.</h2>
        </div>
        <div className="mt-14 grid gap-4 min-[900px]:grid-cols-2">
          <div className="rounded-[22px] border border-resin/40 bg-ink2 p-7 min-[900px]:p-9" data-reveal>
            <h3 className="t-h text-[24px]">C&apos;est pour vous si…</h3>
            <ul className="mt-6 grid list-none gap-4 p-0">
              {OUI.map((t) => (
                <li key={t} className="flex gap-3 text-[17px]">
                  <svg className="mt-1 flex-none text-resin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[22px] border border-line bg-transparent p-7 min-[900px]:p-9" data-reveal>
            <h3 className="t-h text-[24px] text-steel">Ce n&apos;est pas pour vous si…</h3>
            <ul className="mt-6 grid list-none gap-4 p-0">
              {NON.map((t) => (
                <li key={t} className="flex gap-3 text-[17px] text-steel">
                  <svg className="mt-1 flex-none text-steel2" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
