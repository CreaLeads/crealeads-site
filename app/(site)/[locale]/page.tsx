import Hero from "@/components/accueil/Hero";
import { AppelFinal, FaqCourte, Garantie, Labo, OffreResume, Poles, Preuves } from "@/components/accueil/Sections";
import { messages } from "@/lib/messages";
import { metaPage } from "@/lib/seo";
import type { Locale } from "@/lib/i18n";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props) {
  const t = messages(params.locale);
  return metaPage(params.locale, "accueil", t.meta.accueil.title, t.meta.accueil.description);
}

export default function Accueil({ params }: Props) {
  const { locale } = params;
  const t = messages(locale);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: t.accueil.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.r } })),
  };
  return (
    <>
      <Hero locale={locale} t={t} />
      <Preuves locale={locale} t={t} />
      <Poles locale={locale} t={t} />
      <OffreResume locale={locale} t={t} />
      <Labo locale={locale} t={t} />
      <Garantie locale={locale} t={t} />
      <FaqCourte locale={locale} t={t} />
      <AppelFinal locale={locale} t={t} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
