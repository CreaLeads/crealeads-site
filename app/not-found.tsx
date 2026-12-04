import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/v3/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="section">
        <div className="wrap max-w-[640px]">
          <p className="kicker text-resin">Erreur 404</p>
          <h1 className="t-h text-h2">Cette page n&apos;existe pas, ou plus.</h1>
          <p className="mt-5 text-lead text-steel">
            Le site a été refait : certaines anciennes pages ont disparu. Repartez de l&apos;accueil, ou laissez-nous votre numéro.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#rappel" className="btn btn-p">Être rappelé</Link>
            <Link href="/" className="btn btn-g">Retour à l&apos;accueil</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
