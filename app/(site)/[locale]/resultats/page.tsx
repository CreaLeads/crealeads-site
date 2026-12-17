import PageProvisoire from "@/components/pages/PageProvisoire";
import { messages } from "@/lib/messages";
import { metaPage } from "@/lib/seo";
import type { Locale } from "@/lib/i18n";

type Props = { params: { locale: Locale } };

export function generateMetadata({ params }: Props) {
  const t = messages(params.locale);
  return { ...metaPage(params.locale, "resultats", t.meta.resultats.title, t.meta.resultats.description), robots: { index: false, follow: true } };
}

export default function Page({ params }: Props) {
  const t = messages(params.locale);
  return <PageProvisoire locale={params.locale} t={t} titre={t.meta.resultats.title} />;
}
