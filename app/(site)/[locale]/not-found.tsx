import Link from "next/link";

// 404 (le texte est bilingue : la langue n'est pas connue à ce niveau)
export default function Introuvable() {
  return (
    <section className="section relative overflow-hidden">
      <div aria-hidden="true" className="halo -right-40 -top-40 h-[520px] w-[520px]" />
      <div className="conteneur relative max-w-[760px]">
        <p className="surtitre m-0">404</p>
        <h1 className="mt-4 text-titre-l">Cette page n&apos;existe pas.</h1>
        <p className="m-0 mt-3 text-intro text-gris" lang="en">This page doesn&apos;t exist.</p>
        <div className="mt-8 flex flex-col gap-3 min-[520px]:flex-row">
          <Link href="/" className="bouton bouton-principal">Retour à l&apos;accueil</Link>
          <Link href="/en" hrefLang="en" lang="en" className="bouton bouton-secondaire">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
