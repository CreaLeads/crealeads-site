import type { Metadata } from "next";
import { Coche, Faq, ICONES, Icone } from "@/components/ui/Blocs";
import { Symbole, Wordmark } from "@/components/ui/Logo";

// Référence interne du design system : couleurs, typo, logos, composants.
// Non indexée, absente du sitemap et des menus.
export const metadata: Metadata = { title: "Design system", robots: { index: false, follow: false } };

const COULEURS = [
  { nom: "Signature", hex: "#12D1C0 → #15C4DE", classe: "bg-signature", usage: "Boutons, halos, points. Jamais de texte sur fond clair (1,9:1)." },
  { nom: "Encre", hex: "#06212A", classe: "bg-encre", usage: "Texte principal (16,7:1 sur blanc)." },
  { nom: "Profond", hex: "#05313A", classe: "bg-profond", usage: "Sections sombres, pied de page." },
  { nom: "Brume", hex: "#F6FAFB", classe: "bg-brume border border-filet", usage: "Fond clair alterné." },
  { nom: "Sarcelle", hex: "#08766E", classe: "bg-sarcelle", usage: "Texte d'accent sur fond clair (5,5:1)." },
  { nom: "Gris", hex: "#4B636B", classe: "bg-gris", usage: "Texte secondaire (6,4:1)." },
  { nom: "Filet", hex: "#E2ECEE", classe: "bg-filet", usage: "Bordures et séparations." },
  { nom: "Sur sombre", hex: "#A9C3C8", classe: "bg-sur-sombre", usage: "Texte secondaire sur Profond (7,5:1)." },
];

export default function DesignSystem() {
  return (
    <div className="section">
      <div className="conteneur grid gap-16">
        <header className="flex flex-col gap-3">
          <p className="surtitre m-0">Design system</p>
          <h1 className="text-titre-l">crealeads. — tokens et composants</h1>
        </header>

        <section className="grid gap-6">
          <h2 className="text-titre-m">Logo</h2>
          <div className="grid gap-4 min-[800px]:grid-cols-3">
            <div className="carte flex h-36 items-center justify-center"><Wordmark hauteur={28} /></div>
            <div className="flex h-36 items-center justify-center rounded-carte bg-profond"><Wordmark variante="clair" hauteur={28} /></div>
            <div className="carte flex h-36 items-center justify-center"><Wordmark variante="mono" hauteur={28} /></div>
          </div>
          <div className="flex items-center gap-6">
            <Symbole taille={64} />
            <Symbole taille={40} />
            <Symbole taille={28} />
            <Symbole taille={40} tuile={false} />
          </div>
        </section>

        <section className="grid gap-6">
          <h2 className="text-titre-m">Couleurs</h2>
          <ul className="m-0 grid list-none gap-4 p-0 min-[700px]:grid-cols-2 min-[1000px]:grid-cols-4">
            {COULEURS.map((c) => (
              <li key={c.nom} className="carte overflow-hidden">
                <div className={`h-24 ${c.classe}`} />
                <div className="p-4">
                  <p className="m-0 font-semibold">{c.nom}</p>
                  <p className="m-0 font-mono text-[13px] text-gris">{c.hex}</p>
                  <p className="m-0 mt-2 text-[14px] text-gris">{c.usage}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-4">
          <h2 className="text-titre-m">Typographie</h2>
          <p className="m-0 text-titre-xl font-titre font-extrabold">Syne 800, titre XL</p>
          <p className="m-0 text-titre-l font-titre font-extrabold">Syne 800, titre L</p>
          <p className="m-0 text-titre-m font-titre font-bold">Syne 700, titre M</p>
          <p className="m-0 text-intro text-gris">Inter, texte d&apos;introduction. Des clients qui viennent. Du temps qui revient.</p>
          <p className="m-0 text-[17px]">Inter 17 px, texte courant.</p>
          <p className="surtitre m-0">Surtitre</p>
        </section>

        <section className="grid gap-4">
          <h2 className="text-titre-m">Boutons</h2>
          <div className="flex flex-wrap gap-3">
            <a href="#" className="bouton bouton-principal">Réserver 20 min</a>
            <a href="#" className="bouton bouton-secondaire">Voir l&apos;offre</a>
            <a href="#" className="bouton bouton-sombre">Bouton sombre</a>
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-titre-m">Icônes des pôles</h2>
          <div className="flex flex-wrap gap-4">
            {Object.entries(ICONES).map(([nom, d]) => (
              <span key={nom} className="carte flex items-center gap-3 px-4 py-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-signature text-encre"><Icone d={d} /></span>
                {nom}
              </span>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          <h2 className="text-titre-m">Liste et FAQ</h2>
          <ul className="m-0 grid list-none gap-3 p-0">
            <li className="flex gap-3"><Coche />Élément de liste avec coche</li>
          </ul>
          <Faq items={[{ q: "Une question ?", r: "La réponse, en texte secondaire." }]} />
        </section>
      </div>
    </div>
  );
}
