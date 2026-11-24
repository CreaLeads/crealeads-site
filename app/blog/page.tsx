import Link from "next/link";
import Header from "@/components/home/Header";
import Footer from "@/components/Footer";
import { allArticles } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Blog : trouver des clients quand on est artisan du bâtiment",
  description:
    "Publicité Facebook et Instagram, demandes qualifiées, suivi des devis : des conseils concrets pour les entreprises du bâtiment, par le dirigeant de Surface Béton.",
  path: "/blog",
});

const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
function frDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export default function BlogIndex() {
  const articles = allArticles();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Blog CreaLeads.ai",
    url: `${SITE_URL}/blog`,
    blogPost: articles.map((a) => ({
      "@type": "BlogPosting",
      headline: a.title,
      description: a.description,
      datePublished: a.date,
      url: `${SITE_URL}/blog/${a.slug}`,
    })),
  };

  return (
    <>
      <Header />
      <main className="pad">
        <div className="wrap">
          <p className="kicker text-resin">Le blog</p>
          <h1 className="t-h max-w-[18ch] text-h1">Trouver des clients quand on est artisan.</h1>
          <p className="mt-5 max-w-[62ch] text-lead text-steel">
            Publicité Meta, demandes, devis et relances : ce que j&apos;ai appris en faisant tourner les campagnes de Surface Béton.
          </p>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2">
            {articles.map((a) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} className="flex flex-col bg-ink2 p-6 no-underline hover:bg-ink3 sm:p-7">
                <span className="mb-3 text-[12.5px] text-steel2">
                  {a.geo ? `${a.geo} — ` : ""}
                  {frDate(a.date)}, {a.readingTime}
                </span>
                <h2 className="t-h mb-2 text-h3">{a.title}</h2>
                <span className="flex-grow text-[15px] leading-relaxed text-steel">{a.excerpt}</span>
                <span className="mt-4 text-sm font-semibold text-resin">Lire l&apos;article</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
