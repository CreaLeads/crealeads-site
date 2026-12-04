import Header from "@/components/v3/Header";
import Footer from "@/components/Footer";

export type LegalSection = { h: string; p: (string | string[])[] };

// Gabarit commun des pages légales : titre, date de mise à jour, sections.
// Une entrée `string[]` dans `p` est rendue comme une liste à puces.
export default function LegalPage({
  kicker,
  title,
  updated,
  sections,
}: {
  kicker: string;
  title: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <Header />
      <main className="section">
        <article className="wrap max-w-[820px]">
          <p className="kicker text-resin">{kicker}</p>
          <h1 className="t-h text-h2">{title}</h1>
          <p className="mt-3 text-sm text-steel2">Dernière mise à jour : {updated}</p>
          <div className="mt-10 grid gap-9">
            {sections.map((s) => (
              <section key={s.h}>
                <h2 className="t-h mb-3 text-h3">{s.h}</h2>
                <div className="grid gap-3 text-[15.5px] leading-relaxed text-steel">
                  {s.p.map((para, i) =>
                    Array.isArray(para) ? (
                      <ul key={i} className="m-0 grid list-disc gap-1.5 pl-5">
                        {para.map((li) => (
                          <li key={li}>{li}</li>
                        ))}
                      </ul>
                    ) : (
                      <p key={i}>{para}</p>
                    )
                  )}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
