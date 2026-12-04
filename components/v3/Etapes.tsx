const ETAPES = [
  {
    n: "01",
    qui: "On s'en occupe",
    titre: "On lance vos publicités",
    texte: "Sur Facebook et Instagram, autour de chez vous. Visuels, textes, réglages : vous n'avez rien à faire.",
  },
  {
    n: "02",
    qui: "On s'en occupe",
    titre: "Les demandes arrivent",
    texte: "Directement dans votre tableau de bord, avec la ville, le projet et la surface. Rien ne se perd dans un tableur.",
  },
  {
    n: "03",
    qui: "À vous",
    titre: "Vous rappelez et vous signez",
    texte: "C'est la seule partie qui vous revient. Et c'est votre métier.",
  },
];

export default function Etapes() {
  return (
    <section id="comment" className="section relative border-t border-line">
      <div className="wrap">
        <div className="max-w-[780px]" data-reveal>
          <p className="kicker">Comment ça se passe</p>
          <h2 className="t-h mt-5 text-[clamp(36px,5.4vw,72px)] leading-[0.98]">
            Trois étapes. <span className="text-steel">Vous ne gérez que la dernière.</span>
          </h2>
        </div>
        <ol className="mt-14 grid list-none gap-4 p-0 min-[900px]:grid-cols-3">
          {ETAPES.map((e, i) => {
            const vous = i === ETAPES.length - 1;
            return (
              <li
                key={e.n}
                data-reveal
                className={`relative flex flex-col gap-4 rounded-[22px] border p-7 min-[900px]:p-8 ${
                  vous ? "border-resin/60 bg-[linear-gradient(160deg,rgba(47,224,168,0.14),rgba(19,32,29,0.6))]" : "border-line bg-ink2"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`num text-[15px] ${vous ? "text-resin" : "text-steel2"}`}>{e.n}</span>
                  <span className={`rounded-full px-3 py-1 text-[12.5px] font-semibold ${vous ? "bg-resin text-resinink" : "border border-line2 text-steel"}`}>{e.qui}</span>
                </div>
                <h3 className="t-h text-[clamp(22px,2.2vw,28px)] leading-[1.08]">{e.titre}</h3>
                <p className="text-[16px] text-steel">{e.texte}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
