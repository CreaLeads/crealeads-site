"use client";

import { useEffect, useRef, useState } from "react";
import CalButton from "@/components/ui/CalButton";
import type { Messages } from "@/messages/fr";

type T = Messages["pageContact"]["assistant"];
type Bulle = { de: "bot" | "vous"; texte: string };

// Assistant d'orientation : trois questions à choix, réponses écrites à l'avance.
// Aucune IA, rien n'est envoyé ni enregistré.
export default function Assistant({ t, reserver, lienOffre }: { t: T; reserver: string; lienOffre: string }) {
  const [etape, setEtape] = useState(-1); // -1 : pas commencé
  const [bulles, setBulles] = useState<Bulle[]>([]);
  const [fin, setFin] = useState<null | "rdv" | "formulaire">(null);
  const fil = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = fil.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [bulles]);

  function demarrer() {
    setFin(null);
    setEtape(0);
    setBulles([{ de: "bot", texte: t.questions[0].texte }]);
  }

  function repondre(v: string, l: string) {
    const q = t.questions[etape];
    const suite: Bulle[] = [...bulles, { de: "vous", texte: l }];
    let conclusion: string | null = null;
    let issue: "rdv" | "formulaire" = "rdv";
    if (q.id === "activite" && v === "non") {
      conclusion = t.reponses.horsCible;
      issue = "formulaire";
    } else if (q.id === "zone" && v === "non") {
      conclusion = t.reponses.horsZone;
      issue = "formulaire";
    } else if (q.id === "besoin") {
      conclusion = t.reponses[v as "demandes" | "temps" | "deux"];
    }
    if (conclusion) {
      setBulles([...suite, { de: "bot", texte: conclusion }]);
      setEtape(t.questions.length);
      setFin(issue);
    } else {
      setBulles([...suite, { de: "bot", texte: t.questions[etape + 1].texte }]);
      setEtape(etape + 1);
    }
  }

  const question = etape >= 0 && etape < t.questions.length ? t.questions[etape] : null;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-carte border border-filet bg-white shadow-carte">
      <div className="flex items-center gap-3 border-b border-filet px-5 py-4">
        <span aria-hidden="true" className="relative flex h-9 w-9 items-center justify-center rounded-full bg-encre">
          <span className="font-titre text-[15px] font-extrabold text-white">c</span>
          <span className="absolute bottom-[9px] right-[9px] h-[5px] w-[5px] rounded-full bg-signature" />
        </span>
        <p className="m-0 text-[15px] font-semibold">{t.nom}</p>
      </div>

      <div ref={fil} aria-live="polite" className="flex min-h-[220px] flex-1 flex-col gap-3 overflow-y-auto bg-brume/60 px-5 py-5">
        {etape === -1 ? (
          <div className="m-auto text-center">
            <p className="m-0 max-w-[300px] text-[16px] text-gris">{t.texte}</p>
            <button type="button" onClick={demarrer} className="bouton bouton-sombre mt-5">
              {t.demarrer}
            </button>
          </div>
        ) : (
          bulles.map((b, i) => (
            <p
              key={i}
              className={`m-0 max-w-[85%] rounded-2xl px-4 py-2.5 text-[15.5px] leading-snug ${
                b.de === "bot" ? "self-start rounded-bl-md bg-white text-encre shadow-sm" : "self-end rounded-br-md bg-encre text-white"
              }`}
            >
              <span className="sr-only">{b.de === "bot" ? `${t.nom} : ` : ""}</span>
              {b.texte}
            </p>
          ))
        )}
      </div>

      {(question || fin) && (
        <div className="flex flex-wrap gap-2 border-t border-filet px-5 py-4">
          {question &&
            question.choix.map((c) => (
              <button
                key={c.v}
                type="button"
                onClick={() => repondre(c.v, c.l)}
                className="rounded-pilule border border-filet-fort bg-white px-4 py-2 text-[15px] font-semibold text-encre transition-colors hover:border-sarcelle hover:text-sarcelle"
              >
                {c.l}
              </button>
            ))}
          {fin && (
            <>
              {fin === "rdv" ? (
                <CalButton className="bouton bouton-principal !py-2.5">{reserver}</CalButton>
              ) : (
                <a href="#formulaire" className="bouton bouton-principal !py-2.5">
                  {t.ctaFormulaire}
                </a>
              )}
              {fin === "rdv" && (
                <a href={lienOffre} className="bouton bouton-secondaire !py-2.5">
                  {t.ctaOffre}
                </a>
              )}
              <button type="button" onClick={demarrer} className="px-2 text-[14px] font-semibold text-gris underline underline-offset-2 hover:text-encre">
                {t.recommencer}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
