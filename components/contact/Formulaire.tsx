"use client";

import { useState, type FormEvent } from "react";
import { consentementDonne, nouvelId, suivre } from "@/lib/meta-client";
import type { Messages } from "@/messages/fr";

type T = Messages["pageContact"]["formulaire"];
type Erreur = keyof T["erreurs"];

const champ =
  "mt-1.5 block w-full rounded-xl border border-filet-fort bg-white px-4 py-3 text-[16px] text-encre placeholder:text-gris/70 focus:border-sarcelle focus:outline-none focus:ring-2 focus:ring-signature/40";
const etiquette = "block text-[14px] font-semibold text-encre";

// Formulaire de rappel → /api/demande → table site_leads.
// Sans JavaScript, rien n'est envoyé : la page garde le lien Cal.com et l'email.
export default function Formulaire({ t, lienConfidentialite }: { t: T; lienConfidentialite: string }) {
  const [etat, setEtat] = useState<"saisie" | "envoi" | "ok">("saisie");
  const [erreur, setErreur] = useState<Erreur | null>(null);

  async function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) || "").trim();
    if (!v("nom") || !v("metier") || !v("zone") || !v("email") || !v("telephone")) return setErreur("champs");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"))) return setErreur("email");
    const chiffres = v("telephone").replace(/\D/g, "");
    if (chiffres.length < 9 || chiffres.length > 13) return setErreur("telephone");

    setErreur(null);
    setEtat("envoi");
    const eventId = nouvelId("lead");
    try {
      const r = await fetch("/api/demande", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          nom: v("nom"),
          metier: v("metier"),
          zone: v("zone"),
          email: v("email"),
          telephone: v("telephone"),
          message: v("message"),
          site: v("site"),
          consentement: consentementDonne(),
          eventId,
        }),
      });
      const j = (await r.json().catch(() => ({}))) as { ok?: boolean; erreur?: string };
      if (!r.ok || !j.ok) {
        setEtat("saisie");
        return setErreur(j.erreur === "email" || j.erreur === "telephone" || j.erreur === "champs" ? j.erreur : "envoi");
      }
      suivre("Lead", eventId);
      setEtat("ok");
    } catch {
      setEtat("saisie");
      setErreur("envoi");
    }
  }

  if (etat === "ok") {
    return (
      <div role="status" className="rounded-2xl bg-brume p-6">
        <p className="m-0 flex items-center gap-3 font-titre text-[22px] font-extrabold">
          <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-signature text-encre">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          {t.ok.titre}
        </p>
        <p className="m-0 mt-3 text-[16px] text-gris">{t.ok.texte}</p>
      </div>
    );
  }

  return (
    <form onSubmit={envoyer} noValidate className="grid gap-4" aria-describedby={erreur ? "erreur-formulaire" : undefined}>
      <div className="grid gap-4 min-[560px]:grid-cols-2">
        <label className={etiquette}>
          {t.nom}
          <input name="nom" autoComplete="name" required maxLength={80} className={champ} />
        </label>
        <label className={etiquette}>
          {t.metier}
          <select name="metier" required defaultValue="" className={champ}>
            <option value="" disabled>
              {t.metierChoisir}
            </option>
            {t.metiers.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </label>
        <label className={etiquette}>
          {t.zone}
          <input name="zone" required maxLength={80} placeholder={t.zoneAide} className={champ} />
        </label>
        <label className={etiquette}>
          {t.tel}
          <input name="telephone" type="tel" autoComplete="tel" inputMode="tel" required maxLength={30} className={champ} />
        </label>
      </div>
      <label className={etiquette}>
        {t.email}
        <input name="email" type="email" autoComplete="email" required maxLength={120} className={champ} />
      </label>
      <label className={etiquette}>
        {t.message} <span className="font-normal text-gris">({t.facultatif})</span>
        <textarea name="message" rows={4} maxLength={2000} placeholder={t.messageAide} className={`${champ} resize-y`} />
      </label>
      {/* Pot de miel anti-robots, invisible pour les humains et les lecteurs d'écran */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Site
          <input name="site" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {erreur && (
        <p id="erreur-formulaire" role="alert" className="m-0 rounded-xl border border-[#E7B4AE] bg-[#FDF3F2] px-4 py-3 text-[15px] font-medium text-[#9B2C20]">
          {t.erreurs[erreur]}
        </p>
      )}

      <div className="flex flex-col gap-4 min-[560px]:flex-row min-[560px]:items-center">
        <button type="submit" disabled={etat === "envoi"} className="bouton bouton-principal disabled:opacity-70">
          {etat === "envoi" ? t.envoi : t.envoyer}
        </button>
        <p className="m-0 text-[13.5px] text-gris">
          <a href={lienConfidentialite} className="underline decoration-filet-fort underline-offset-2 hover:text-encre">
            {t.rgpd}
          </a>
        </p>
      </div>
    </form>
  );
}
