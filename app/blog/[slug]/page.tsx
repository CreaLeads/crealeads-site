import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/home/Header";
import Footer from "@/components/Footer";
import { ARTICLES, getArticle, CTA_FALLBACK, type Block } from "@/lib/blog";
import { SITE_URL as SITE, AUTHOR } from "@/lib/site";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";

const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
function frDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) return {};
  return pageMeta({
    title: a.title,
    description: a.description,
    path: `/blog/${a.slug}`,
    type: "article",
    publishedTime: a.date,
    modifiedTime: a.updated ?? a.date,
    authors: [AUTHOR.name],
  });
}

// Encart d'appel à l'action : renvoie vers le questionnaire de l'accueil
function CtaCard({ text }: { text?: string }) {
  return (
    <div className="my-8 rounded-[6px] border border-line2 bg-ink2 p-6 sm:p-7">
      <p className="mb-5 text-[15.5px] leading-relaxed text-chalk">{text ?? CTA_FALLBACK}</p>
      <Link href="/#questionnaire" className="btn btn-p">Tester mon cas</Link>
    </div>
  );
}

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case "h2":
      return <h2 key={i} className="t-h mb-3 mt-10 text-[clamp(21px,2.4vw,26px)] leading-[1.15] tracking-[-.016em]">{b.text}</h2>;
    case "p":
      return <p key={i} className="mb-4 text-[16.5px] leading-[1.7] text-steel">{b.text}</p>;
    case "ul":
      return (
        <ul key={i} className="mb-6 grid list-none gap-[11px] p-0">
          {b.items.map((it, j) => (
            <li key={j} className="grid grid-cols-[17px_1fr] gap-[11px] text-[16px] leading-[1.55] text-steel">
              <span aria-hidden className="text-[13px] font-extrabold leading-[1.7] text-resin">✓</span>
              <span>{it}</span>
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote key={i} className="my-6 border-l-[3px] border-resin pl-5 text-[18px] font-[520] leading-snug text-chalk">
          {b.text}
        </blockquote>
      );
    case "cta":
      return <CtaCard key={i} text={b.text} />;
    default:
      return null;
  }
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) notFound();

  const others = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.updated ?? a.date,
    inLanguage: "fr-FR",
    image: `${SITE}/og-image.jpg`,
    author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url, jobTitle: AUTHOR.role },
    publisher: { "@id": `${SITE}/#organization` },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}/blog/${a.slug}` },
    keywords: a.keywords.join(", "),
  };
  const crumbs = breadcrumbJsonLd([
    { name: "Accueil", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: a.title, path: `/blog/${a.slug}` },
  ]);

  return (
    <>
      <Header />
      <main>
        <article className="pad">
          <div className="wrap max-w-[760px]">
            <nav aria-label="Fil d'Ariane" className="mb-6 flex items-center gap-1.5 text-[13px] text-steel2">
              <Link href="/" className="no-underline hover:text-chalk">Accueil</Link>
              <span>/</span>
              <Link href="/blog" className="no-underline hover:text-chalk">Blog</Link>
            </nav>
            <p className="mb-4 text-[13px] text-steel2">
              {a.geo ? `${a.geo} — ` : ""}
              {frDate(a.date)}, {a.readingTime} de lecture
            </p>
            <h1 className="t-h text-[clamp(30px,4.6vw,48px)] leading-[1.05] tracking-[-.022em]">{a.title}</h1>
            <p className="mt-5 text-lead text-steel">{a.excerpt}</p>
            <p className="mb-8 mt-6 border-b border-line pb-8 text-sm text-steel2">
              Par <span className="font-semibold text-chalk">{AUTHOR.name}</span> — {AUTHOR.role}
            </p>

            <div>{a.blocks.map(renderBlock)}</div>

            <div className="mt-10 rounded-[6px] border border-line bg-ink2 p-5 sm:p-6">
              <p className="font-semibold">{AUTHOR.name}</p>
              <p className="mb-2 text-[13px] text-steel2">{AUTHOR.role}</p>
              <p className="text-[15px] leading-relaxed text-steel">{AUTHOR.bio}</p>
            </div>

            {others.length > 0 && (
              <div className="mt-12 border-t border-line pt-8">
                <p className="kicker text-resin">À lire aussi</p>
                <div className="grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2">
                  {others.map((o) => (
                    <Link key={o.slug} href={`/blog/${o.slug}`} className="block bg-ink2 p-5 no-underline hover:bg-ink3">
                      <span className="mb-1 block text-[15px] font-semibold leading-snug">{o.title}</span>
                      <span className="line-clamp-2 block text-[13px] text-steel2">{o.excerpt}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
    </>
  );
}
