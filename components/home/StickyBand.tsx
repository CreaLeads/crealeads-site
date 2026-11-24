"use client";

import { useEffect, useState } from "react";
import { LECTURE_EVENT } from "@/lib/questionnaire";

// Bandeau CTA fixé en bas : apparaît quand le bas du hero passe au-dessus de
// 120 px, et change d'état une fois la lecture du questionnaire affichée.
export default function StickyBand() {
  const [show, setShow] = useState(false);
  const [metier, setMetier] = useState<string | null>(null);

  useEffect(() => {
    const hero = document.getElementById("top");
    const sync = () => {
      if (hero) setShow(hero.getBoundingClientRect().bottom < 120);
    };
    const onLecture = (e: Event) => setMetier((e as CustomEvent<{ metier: string } | null>).detail?.metier ?? null);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    window.addEventListener(LECTURE_EVENT, onLecture);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      window.removeEventListener(LECTURE_EVENT, onLecture);
    };
  }, []);

  return (
    <div
      role="region"
      aria-label="Appel à l'action"
      className={`fixed inset-x-0 bottom-0 z-[55] border-t border-line2 bg-[rgba(18,29,31,.93)] pb-[env(safe-area-inset-bottom,0px)] shadow-[0_-20px_50px_-30px_#000] backdrop-blur-[16px] transition-transform duration-[260ms] ease-[cubic-bezier(.2,.7,.3,1)] ${
        show ? "translate-y-0" : "translate-y-[102%]"
      }`}
    >
      <div className="wrap flex min-h-[var(--band)] items-center gap-4 py-3">
        <div className="min-w-0">
          <p className="text-[14.5px] font-bold tracking-[-.01em] min-[601px]:text-[15.5px]">
            {metier ? `Votre lecture est prête — ${metier}` : "Trois questions pour voir ce que ça donne chez vous"}
          </p>
          <p className="mt-[2px] hidden text-[13px] text-steel2 min-[601px]:block">
            {metier ? "Il reste l'audit : une heure, et vous savez à quoi vous en tenir." : "Quarante secondes, et je vous dis si c'est jouable ou non."}
          </p>
        </div>
        <a
          className="btn btn-p ml-auto flex-none !px-[17px] !py-3 !text-[14.5px] min-[601px]:!px-[22px] min-[601px]:!py-[13px] min-[601px]:!text-[15px]"
          href={metier ? "#final" : "#questionnaire"}
          tabIndex={show ? undefined : -1}
        >
          {metier ? "Caler un créneau" : "Commencer"}
        </a>
      </div>
    </div>
  );
}
