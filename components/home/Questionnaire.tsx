"use client";

import { useRef, useState } from "react";
import { track } from "@vercel/analytics";
import {
  METIERS, ZONES, CAPACITES, M, Z, C, NEXT_STEP, PHONE_RE, LECTURE_EVENT,
  type Metier, type Zone, type Capacite,
} from "@/lib/questionnaire";
import { CONTACT } from "@/lib/site";

type Answers = { metier?: Metier; zone?: Zone; capa?: Capacite };
type Key = keyof Answers;

const STEPS: { k: Key; q: string; h: string; group: string; opts: { v: string; label: string }[] }[] = [
  { k: "metier", q: "Vous faites quoi, concrètement ?", h: "Le métier change tout : le coût d'une demande n'a rien à voir d'un corps d'état à l'autre.", group: "Votre métier", opts: METIERS },
  { k: "zone", q: "Jusqu'où vous vous déplacez ?", h: "C'est ça qui fixe la taille de l'audience, donc le prix de la demande.", group: "Votre zone", opts: ZONES },
  { k: "capa", q: "Combien de chantiers vous pouvez absorber par mois ?", h: "On calibre le budget sur votre capacité. L'inverse, c'est comme ça qu'on noie un artisan sous des demandes qu'il ne rappelle jamais.", group: "Votre capacité", opts: CAPACITES },
];

const input =
  "w-full rounded-[4px] border border-paperline bg-white px-[14px] py-[13px] text-[15.5px] text-paperink focus:outline focus:outline-2 focus:-outline-offset-1 focus:outline-resin2";

export default function Questionnaire() {
  const [step, setStep] = useState(1);
  const [a, setA] = useState<Answers>({});
  const [f, setF] = useState({ prenom: "", societe: "", tel: "", site_web: "" });
  const [errs, setErrs] = useState<{ prenom?: string; tel?: string }>({});
  const [done, setDone] = useState(false);
  const [saved, setSaved] = useState<"pending" | "ok" | "fail">("pending");
  const timer = useRef<number>();

  const cur = STEPS[step - 1];
  const ok = !!a[cur.k];

  const choose = (k: Key, v: string) => {
    setA((p) => ({ ...p, [k]: v }));
    if (step < 3) {
      track("questionnaire_etape", { etape: step, reponse: v });
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setStep((s) => s + 1), 180);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ok) return;
    if (step < 3) {
      setStep(step + 1);
      return;
    }

    const prenom = f.prenom.trim();
    const tel = f.tel.trim();
    const next: typeof errs = {};
    if (!prenom) next.prenom = "Indiquez votre prénom.";
    if (!tel) next.tel = "Indiquez un numéro où vous joindre.";
    else if (!PHONE_RE.test(tel)) next.tel = "Ce numéro ne ressemble pas à un numéro français (ex. 06 12 34 56 78).";
    setErrs(next);
    if (next.prenom || next.tel) return;

    // La lecture s'affiche tout de suite : on ne fait pas attendre le prospect
    track("questionnaire_etape", { etape: 3, reponse: a.capa! });
    setDone(true);
    window.dispatchEvent(new CustomEvent(LECTURE_EVENT, { detail: { metier: M[a.metier!].n } }));

    let enregistre = false;
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, prenom, telephone: tel, metier: a.metier, zone: a.zone, capacite: a.capa }),
      });
      enregistre = res.ok && (await res.json().catch(() => ({ ok: false }))).ok === true;
    } catch {
      enregistre = false;
    }
    setSaved(enregistre ? "ok" : "fail");
    track("questionnaire_envoi", { metier: a.metier!, zone: a.zone!, capacite: a.capa!, enregistre });
  };

  const reset = () => {
    setA({});
    setStep(1);
    setDone(false);
    setSaved("pending");
    setErrs({});
    window.dispatchEvent(new CustomEvent(LECTURE_EVENT, { detail: null }));
  };

  const m = a.metier ? M[a.metier] : null;
  const prenom = f.prenom.trim();
  const items: [string, string][] =
    done && m && a.zone && a.capa
      ? [
          ["1", (m.data ? "Métier que je pratique : " : "Votre métier : ") + m.n + ". " + m.t],
          ["2", Z[a.zone]],
          ["3", C[a.capa].t + ". " + C[a.capa].b],
          ["→", NEXT_STEP],
        ]
      : [];

  return (
    <div className="overflow-hidden rounded-[7px] border border-paperline bg-white shadow-[0_26px_60px_-34px_rgba(13,21,23,.42)]">
      <div className="flex items-center gap-3 border-b border-paper2 px-5 py-[15px] text-[13.5px] text-papermuted">
        <span aria-live="polite">{done ? "Votre lecture" : `Étape ${step} sur 3`}</span>
        <span className="ml-auto flex gap-[5px]" aria-hidden>
          {[1, 2, 3].map((i) => (
            <i key={i} className={`h-1 w-[26px] rounded-[2px] transition-colors ${done || i <= step ? "bg-resin2" : "bg-paperline"}`} />
          ))}
        </span>
      </div>

      {!done ? (
        <form onSubmit={submit} noValidate>
          <div className="px-5 pb-5 pt-[22px]">
            <p className="text-[clamp(20px,2.4vw,25px)] font-[760] leading-[1.14] tracking-[-.018em] [font-stretch:108%]">{cur.q}</p>
            <p className="mt-2 text-sm text-papermuted">{cur.h}</p>
            <div className="mt-5 grid gap-[9px]" role="group" aria-label={cur.group}>
              {cur.opts.map((o) => {
                const on = a[cur.k] === o.v;
                return (
                  <button
                    key={o.v}
                    type="button"
                    aria-pressed={on}
                    onClick={() => choose(cur.k, o.v)}
                    className={`flex w-full cursor-pointer items-center gap-[13px] rounded-[4px] border px-4 py-[14px] text-left text-[15.5px] text-paperink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-resin2 ${
                      on
                        ? "border-resin2 bg-[rgba(0,168,124,.07)] shadow-[inset_0_0_0_1px_#00A87C]"
                        : "border-paperline bg-white hover:border-[#8FA39D] hover:bg-[#F7F9F7]"
                    }`}
                  >
                    <i
                      className={`relative h-[18px] w-[18px] flex-[0_0_18px] rounded-full border-[1.5px] ${
                        on ? "border-resin2 bg-resin2 after:absolute after:inset-1 after:rounded-full after:bg-white after:content-['']" : "border-paperline"
                      }`}
                    />
                    {o.label}
                  </button>
                );
              })}
            </div>

            {step === 3 && (
              <div className="mt-5 grid grid-cols-1 gap-[11px] min-[481px]:grid-cols-2">
                <div>
                  <label htmlFor="f_prenom" className="mb-[5px] block text-[12.5px] text-papermuted">Prénom</label>
                  <input
                    id="f_prenom" name="prenom" autoComplete="given-name" placeholder="Enzo" className={input}
                    value={f.prenom} onChange={(e) => setF({ ...f, prenom: e.target.value })}
                    aria-invalid={!!errs.prenom} aria-describedby={errs.prenom ? "e_prenom" : undefined} required
                  />
                  {errs.prenom && <p id="e_prenom" className="mt-[5px] text-[12.5px] text-[#B3261E]">{errs.prenom}</p>}
                </div>
                <div>
                  <label htmlFor="f_soc" className="mb-[5px] block text-[12.5px] text-papermuted">Entreprise</label>
                  <input
                    id="f_soc" name="societe" autoComplete="organization" placeholder="Surface Béton" className={input}
                    value={f.societe} onChange={(e) => setF({ ...f, societe: e.target.value })}
                  />
                </div>
                <div className="min-[481px]:col-span-2">
                  <label htmlFor="f_tel" className="mb-[5px] block text-[12.5px] text-papermuted">Téléphone</label>
                  <input
                    id="f_tel" name="tel" type="tel" inputMode="tel" autoComplete="tel" placeholder="06 00 00 00 00" className={input}
                    value={f.tel} onChange={(e) => setF({ ...f, tel: e.target.value })}
                    aria-invalid={!!errs.tel} aria-describedby={errs.tel ? "e_tel" : undefined} required
                  />
                  {errs.tel && <p id="e_tel" className="mt-[5px] text-[12.5px] text-[#B3261E]">{errs.tel}</p>}
                </div>
                {/* Piège à robots : invisible pour un humain */}
                <div aria-hidden className="absolute left-[-10000px] h-px w-px overflow-hidden">
                  <label htmlFor="f_site">Site web</label>
                  <input id="f_site" name="site_web" tabIndex={-1} autoComplete="off" value={f.site_web} onChange={(e) => setF({ ...f, site_web: e.target.value })} />
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 border-t border-paper2 bg-[#FBFCFB] px-5 py-4">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="cursor-pointer border-0 bg-transparent px-[2px] py-2 text-sm text-papermuted underline underline-offset-[3px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-resin2"
              >
                Revenir
              </button>
            )}
            <button type="submit" className="btn btn-p ml-auto" disabled={!ok}>
              {step === 3 ? "Voir ma lecture" : "Continuer"}
            </button>
          </div>
        </form>
      ) : (
        <div className="px-5 pb-5 pt-[22px]" aria-live="polite">
          <p className="text-[clamp(19px,2.2vw,23px)] font-[760] leading-[1.16] tracking-[-.016em] [font-stretch:108%]">
            {prenom ? `${prenom}, voilà` : "Voilà"} ce que je lis de votre situation
          </p>
          <ul className="mt-[18px] grid list-none gap-[14px] p-0">
            {items.map(([n, t]) => (
              <li key={n} className="grid grid-cols-[22px_1fr] gap-3 text-[15px] leading-[1.5]">
                <span className="mt-[2px] grid h-[22px] w-[22px] place-items-center rounded-[3px] bg-[rgba(0,168,124,.12)] text-xs font-extrabold text-resin2">{n}</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
          {saved === "fail" && (
            <p className="mt-[18px] rounded-[4px] border border-paperline bg-paper px-4 py-3 text-[14.5px] leading-[1.5]">
              Votre demande n&apos;a pas pu m&apos;être transmise. Appelez-moi directement au{" "}
              <a href={`tel:${CONTACT.phone}`} className="font-bold tabular-nums">{CONTACT.phoneDisplay}</a>.
            </p>
          )}
          <div className="mt-[22px] flex flex-wrap items-center gap-[11px]">
            <a className="btn btn-p" href="#final">Caler un créneau</a>
            <button
              type="button"
              onClick={reset}
              className="cursor-pointer border-0 bg-transparent px-[2px] py-2 text-sm text-papermuted underline underline-offset-[3px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-resin2"
            >
              Refaire
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
