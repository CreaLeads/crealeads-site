import Link from "next/link";

const NAV = [
  { href: "/#plateforme", label: "La plateforme" },
  { href: "/#preuve", label: "La preuve" },
  { href: "/#deroule", label: "Comment ça marche" },
  { href: "/#prix", label: "Prix" },
];

export default function Header() {
  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-50 border-b border-line bg-[rgba(13,21,23,.86)] backdrop-blur-[14px]">
      <div className="wrap flex h-[66px] items-center gap-[26px]">
        <Link href="/" className="whitespace-nowrap text-[19.5px] font-extrabold tracking-[-.03em] no-underline [font-stretch:118%]">
          CreaLeads<span className="text-resin">.ai</span>
        </Link>
        <nav className="ml-auto hidden gap-6 text-[14.5px] text-steel min-[861px]:flex" aria-label="Navigation principale">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="no-underline hover:text-chalk">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/#questionnaire" className="btn btn-g ml-auto !px-[17px] !py-[10px] !text-[14.5px] min-[861px]:ml-0">
          Tester mon cas
        </Link>
      </div>
    </header>
  );
}
