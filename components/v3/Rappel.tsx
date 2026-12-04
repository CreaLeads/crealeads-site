"use client";

import { useState } from "react";
import { TELEPHONE, TELEPHONE_LIEN } from "@/lib/offre";
import { consentementDonne, nouvelId, suivre } from "@/lib/meta-client";
import CalButton from "@/components/v3/CalButton";

type Statut = "repos" | "envoi" | "ok" | "erreur";
type Champs = { prenom: string; societe: string; telephone: string; zone: string; capacite: string };
type Erreurs = Partial<Record<keyof Champs, string>>;

// Même règles que la route /api/demande
function verifier(f: Champs): Erreurs {
  const e: Erreurs = {};
  if (!f.prenom.trim()) e.prenom = "Indiquez votre prénom.";
  const chiffres = f.telephone.replace(/\D/g, "");
  if (!f.telephone.trim()) e.telephone = "Indiquez un numéro où vous joindre.";
  else if (chiffres.length < 9 || chiffres.length > 13) e.telephone = "Ce numéro semble incomplet.";
  if (!f.zone.trim()) e.zone = "Indiquez votre ville ou votre département.";
  if (!f.capacite) e.capacite = "Choisissez une réponse.";
  return e;
}

const champ =
  "w-full h-[52px] rounded-xl border border-line2 bg-ink px-4 text-[16px] text-chalk placeholder:text-steel2 transition-colors focus:border-resin focus:outline-none aria-[invalid=true]:border-[#FF8A7A]";

export default function Rappel() {
  const [f, setF] = useState<Champs>({ prenom: "", societe: "", telephone: "", zone: "", capacite: "" });
  const [err, setErr] = useState<Erreurs>({});
  const [statut, setStatut] = useState<Statut>("repos");
  const [message, setMessage] = useState("");

  const maj = (k: keyof Champs) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF((x) => ({ ...x, [k]: e.target.value }));

  const envoyer = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = verifier(f);
    setErr(v);
    if (Object.keys(v).length) return;
    setStatut("envoi");
    setMessage("");
    const eventId = nouvelId("lead");
    const consentement = consentementDonne();
    try {
      const r = await fetch("/api/demande", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...f, consentement, eventId }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.erreur || "Envoi impossible");
      suivre("Lead", eventId, { content_name: "Rappel résine de sol" });
      setStatut("ok");
    } catch (x) {
      setStatut("erreur");
      setMessage(x instanceof Error ? x.message : "Envoi impossible");
    }
  };

  const erreur = (k: keyof Champs) =>
    err[k] ? (
      <p id={`err-${k}`} className="mt-1.5 text-[13.5px] text-[#FF8A7A]">
        {err[k]}
      </p>
    ) : null;

  return (
    <section id="rappel" className="section relative overflow-hidden border-t border-line">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_50%_at_80%_60%,rgba(47,224,168,0.12),transparent_70%)]" />
      <div className="wrap relative grid gap-12 min-[1000px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[1000px]:gap-16">
        <div data-reveal>
          <p className="kicker">Parlons de votre zone</p>
          <h2 className="t-h mt-5 text-[clamp(36px,5vw,64px)] leading-[0.98]">On en parle 20 minutes ?</h2>
          <p className="mt-6 max-w-[480px] text-[18px] text-steel">
            Réservez un créneau, ou laissez votre numéro : Enzo vous rappelle pour voir ce qu&apos;on peut faire chez vous.
          </p>
          <div className="mt-8 flex flex-col gap-3 min-[520px]:flex-row">
            <CalButton className="btn btn-p">Réserver 20 min</CalButton>
            {TELEPHONE && (
              <a href={`tel:${TELEPHONE_LIEN}`} className="btn btn-g">
                <span className="num font-semibold">{TELEPHONE}</span>
              </a>
            )}
          </div>
        </div>

        <div data-reveal>
          {statut === "ok" ? (
            <div role="status" className="rounded-[22px] border border-resin/50 bg-ink2 p-8 text-center min-[900px]:p-10">
              <p className="t-h text-[30px]">C&apos;est noté.</p>
              <p className="mt-3 text-[17px] text-steel">Enzo vous rappelle dans la journée (jours ouvrés) pour voir si votre zone est libre.</p>
            </div>
          ) : (
            <form onSubmit={envoyer} noValidate className="grid gap-4 rounded-[22px] border border-line2 bg-ink2 p-6 min-[900px]:p-9">
              <div className="grid gap-4 min-[560px]:grid-cols-2">
                <div>
                  <label htmlFor="r-prenom" className="mb-1.5 block text-[14px] text-steel">Prénom</label>
                  <input id="r-prenom" autoComplete="given-name" value={f.prenom} onChange={maj("prenom")} className={champ} aria-invalid={!!err.prenom} aria-describedby={err.prenom ? "err-prenom" : undefined} />
                  {erreur("prenom")}
                </div>
                <div>
                  <label htmlFor="r-societe" className="mb-1.5 block text-[14px] text-steel">Entreprise <span className="text-steel2">(facultatif)</span></label>
                  <input id="r-societe" autoComplete="organization" value={f.societe} onChange={maj("societe")} className={champ} />
                </div>
              </div>
              <div>
                <label htmlFor="r-tel" className="mb-1.5 block text-[14px] text-steel">Téléphone</label>
                <input id="r-tel" type="tel" inputMode="tel" autoComplete="tel" value={f.telephone} onChange={maj("telephone")} className={champ} aria-invalid={!!err.telephone} aria-describedby={err.telephone ? "err-telephone" : undefined} />
                {erreur("telephone")}
              </div>
              <div>
                <label htmlFor="r-zone" className="mb-1.5 block text-[14px] text-steel">Votre zone (ville ou département)</label>
                <input id="r-zone" value={f.zone} onChange={maj("zone")} className={champ} aria-invalid={!!err.zone} aria-describedby={err.zone ? "err-zone" : undefined} />
                {erreur("zone")}
              </div>
              <div>
                <label htmlFor="r-capa" className="mb-1.5 block text-[14px] text-steel">Chantiers en plus possibles par mois</label>
                <select id="r-capa" value={f.capacite} onChange={maj("capacite")} className={`${champ} appearance-none`} aria-invalid={!!err.capacite} aria-describedby={err.capacite ? "err-capacite" : undefined}>
                  <option value="" disabled>Choisir</option>
                  <option value="1-2">1 à 2 chantiers</option>
                  <option value="3-5">3 à 5 chantiers</option>
                  <option value="6+">6 chantiers et plus</option>
                </select>
                {erreur("capacite")}
              </div>
              <button type="submit" disabled={statut === "envoi"} className="btn btn-p mt-2 w-full">
                {statut === "envoi" ? "Envoi…" : "Être rappelé"}
              </button>
              {statut === "erreur" && (
                <p role="alert" className="text-center text-[14px] text-[#FF8A7A]">
                  {message}. Réessayez, ou réservez un créneau à gauche.
                </p>
              )}
              <p className="text-center text-[13px] text-steel2">
                Vos informations servent uniquement à vous rappeler.{" "}
                <a href="/politique-de-confidentialite" className="text-steel underline underline-offset-2 hover:text-chalk">Confidentialité</a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
