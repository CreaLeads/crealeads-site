import Header from "@/components/home/Header";
import Hero from "@/components/home/Hero";
import QuestionnaireSection from "@/components/home/QuestionnaireSection";
import Story from "@/components/home/Story";
import Platform from "@/components/home/Platform";
import Proof from "@/components/home/Proof";
import Process from "@/components/home/Process";
import Honesty from "@/components/home/Honesty";
import Pricing from "@/components/home/Pricing";
import Faq, { FAQS } from "@/components/home/Faq";
import FinalCta from "@/components/home/FinalCta";
import Footer from "@/components/Footer";
import StickyBand from "@/components/home/StickyBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "CreaLeads.ai — Plateforme d'acquisition pour les métiers du bâtiment",
  description:
    "Campagnes Meta montées sur votre zone et votre métier, puis une plateforme qui trie, chiffre et relance chaque demande jusqu'au devis envoyé. Construite et utilisée d'abord par Surface Béton, entreprise de résine en Île-de-France.",
  path: "/",
  ogTitle: "CreaLeads.ai — Générer la demande, c'est la moitié du travail",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <QuestionnaireSection />
        <Story />
        <Platform />
        <Proof />
        <Process />
        <Honesty />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
