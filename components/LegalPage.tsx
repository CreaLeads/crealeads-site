export type LegalSection = { h: string; p: (string | string[])[] };

// Gabarit commun des pages légales : titre, date de mise à jour, sections.
// Une entrée `string[]` dans `p` est rendue comme une liste à puces.
// L'en-tête et le pied de page viennent du layout (legal).
export default function LegalPage({ kicker, title, updated, sections }: { kicker: string; title: string; updated: string; sections: LegalSection[] }) {
  return (
    <article className="section">
      <div className="conteneur max-w-[820px]">
        <p className="surtitre">{kicker}</p>
        <h1 className="mt-4 text-titre-l">{title}</h1>
        <p className="mt-3 text-[14px] text-gris">Dernière mise à jour : {updated}</p>
        <div className="mt-10 grid gap-9">
          {sections.map((s) => (
            <section key={s.h}>
              <h2 className="mb-3 text-titre-s">{s.h}</h2>
              <div className="grid gap-3 text-[16px] leading-relaxed text-gris">
                {s.p.map((para, i) =>
                  Array.isArray(para) ? (
                    <ul key={i} className="m-0 grid list-disc gap-1.5 pl-5">
                      {para.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={i} className="m-0">
                      {para}
                    </p>
                  )
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
