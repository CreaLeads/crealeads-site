import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/home/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="pad">
        <div className="wrap max-w-[640px]">
          <p className="kicker text-resin">Erreur 404</p>
          <h1 className="t-h text-h2">Cette page n&apos;existe pas, ou plus.</h1>
          <p className="mt-5 text-lead text-steel">
            Le site a été refait : certaines anciennes pages ont disparu. Le plus utile, c&apos;est de commencer par les trois questions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#questionnaire" className="btn btn-p">Tester mon cas</Link>
            <Link href="/" className="btn btn-g">Retour à l&apos;accueil</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
