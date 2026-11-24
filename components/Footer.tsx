import Link from "next/link";

// Le pied de page réserve la hauteur du bandeau CTA (var(--band)) pour que
// rien ne soit masqué en bas de page.
export default function Footer() {
  const links = [
    { href: "/#prix", label: "Prix" },
    { href: "/#questionnaire", label: "Tester mon cas" },
    { href: "/blog", label: "Blog" },
    { href: "/mentions-legales", label: "Mentions légales" },
    { href: "/politique-de-confidentialite", label: "Confidentialité" },
    { href: "/cgv", label: "CGV" },
  ];
  return (
    <footer className="border-t border-line pb-[calc(30px+var(--band)+env(safe-area-inset-bottom,0px))] pt-[30px] text-[13.5px] text-steel2">
      <div className="wrap flex flex-wrap items-center gap-x-[26px] gap-y-[14px]">
        <span>CreaLeads.ai — plateforme d&apos;acquisition pour les métiers du bâtiment</span>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 min-[861px]:ml-auto" aria-label="Liens du pied de page">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="no-underline hover:text-chalk">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
