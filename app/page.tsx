import Header from "@/components/v3/Header";
import Hero from "@/components/v3/Hero";
import Preuve from "@/components/v3/Preuve";
import Etapes from "@/components/v3/Etapes";
import Offre from "@/components/v3/Offre";
import PourQui from "@/components/v3/PourQui";
import Faq, { FAQS } from "@/components/v3/Faq";
import Rappel from "@/components/v3/Rappel";
import Motion from "@/components/v3/Motion";
import Consentement from "@/components/v3/Consentement";
import Footer from "@/components/Footer";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "CreaLeads — Des clients qui veulent un sol en résine, en Île-de-France",
  description:
    "Pour les applicateurs de résine de sol en Île-de-France : on trouve les gens qui ont un projet, vous rappelez et vous signez. 1 000 € par mois, 15 demandes qualifiées garanties, sinon le mois suivant est offert.",
  path: "/",
  ogTitle: "Des clients qui veulent un sol en résine. Chaque semaine.",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

// Parcours : la destination (hero) → la preuve → comment ça se passe → l'offre
// et la garantie → pour qui → questions → rappel.
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Preuve />
        <Etapes />
        <Offre />
        <PourQui />
        <Faq />
        <Rappel />
      </main>
      <Footer />
      <Motion />
      <Consentement />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
