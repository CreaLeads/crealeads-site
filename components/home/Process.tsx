const STEPS = [
  {
    n: "1",
    t: "L'audit, avant de vendre quoi que ce soit",
    p: "On regarde votre métier, votre zone et la concurrence sur la plateforme publicitaire. Si le marché est trop étroit pour tenir, je vous le dis à ce moment-là et on s'arrête.",
    d: "Une heure, par téléphone.",
  },
  {
    n: "2",
    t: "Le montage",
    p: "Compte publicitaire, campagnes, visuels, audiences, formulaire, votre catalogue de prestations dans la plateforme, vos accès. Vous n'avez rien à paramétrer.",
    d: "Une à deux semaines selon le catalogue.",
  },
  {
    n: "3",
    t: "Les demandes, et le suivi",
    p: "Les demandes tombent dans votre pipeline. On ajuste les campagnes sur ce qui se signe réellement, pas sur le coût du clic. Vous gardez la main sur le budget.",
    d: "En continu.",
  },
];

export default function Process() {
  return (
    <section id="deroule" className="pad relative scroll-mt-[66px]">
      <div className="wrap">
        <p className="kicker text-resin">Comment ça se passe</p>
        <h2 className="t-h text-h2">Trois temps, dans cet ordre.</h2>
        <ol className="m-0 mt-[34px] grid list-none grid-cols-1 gap-px overflow-hidden rounded-[6px] border border-line bg-line p-0 min-[801px]:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="bg-ink2 px-[22px] py-6">
              <p className="mb-[14px] text-[15px] font-extrabold tabular-nums text-resin [font-stretch:118%]">{s.n}</p>
              <h3 className="t-h text-h3">{s.t}</h3>
              <p className="mt-[10px] text-[15px] text-steel">{s.p}</p>
              <p className="mt-[14px] text-[12.5px] text-steel2">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
