import type { ReactNode } from "react";

// Composants de base du design system (sans état)

export function TeteDeSection({ surtitre, titre, texte, centre = false }: { surtitre: string; titre: ReactNode; texte?: ReactNode; centre?: boolean }) {
  return (
    <div className={`flex max-w-[760px] flex-col gap-4 ${centre ? "mx-auto items-center text-center" : ""}`} data-reveal>
      <p className="surtitre m-0">{surtitre}</p>
      <h2 className="text-titre-l">{titre}</h2>
      {texte ? <p className="m-0 text-intro text-gris">{texte}</p> : null}
    </div>
  );
}

export function Coche({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`mt-[3px] flex h-5 w-5 flex-none items-center justify-center rounded-full bg-signature ${className}`}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#06212A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 13l4 4L19 7" />
      </svg>
    </span>
  );
}

export function Faq({ items }: { items: { q: string; r: string }[] }) {
  return (
    <div className="faq divide-y divide-filet rounded-carte border border-filet bg-white">
      {items.map((f) => (
        <details key={f.q} className="group px-5 min-[700px]:px-7">
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-[17px] font-semibold leading-snug">
            {f.q}
            <span aria-hidden="true" className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-brume text-sarcelle transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="m-0 max-w-[680px] pb-6 text-[16px] leading-relaxed text-gris">{f.r}</p>
        </details>
      ))}
    </div>
  );
}

// Icônes des pôles (trait, 24 px)
export const ICONES = {
  Acquisition: "M3 11l18-8-8 18-2-8-8-2z",
  CreaFlow: "M13 2L4 14h7l-1 8 9-12h-7l1-8z",
  CreaMotion: "M4 5h16v14H4zM10 9l5 3-5 3V9z",
  CreaWeb: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01",
} as const;

export function Icone({ d, className = "" }: { d: string; className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={d} />
    </svg>
  );
}
