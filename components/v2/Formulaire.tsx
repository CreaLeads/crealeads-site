"use client";

import { useEffect, useState } from "react";
import { getCalApi } from "@calcom/embed-react";

const CAL_LINK = "enzo-crealeads/20min";
const CAL_ORIGIN = "https://cal.eu";
const CAL_EMBED_JS = "https://app.cal.eu/embed/embed.js";
const CAL_NS = "crealeads-20min";

type Statut = "repos" | "envoi" | "ok" | "erreur";

export function BoutonRdv({ className = "", children }: { className?: string; children: React.ReactNode }) {
  useEffect(() => {
    (async () => {
      try {
        const cal = await getCalApi({ namespace: CAL_NS, embedJsUrl: CAL_EMBED_JS });
        cal("ui", { theme: "light", cssVarsPerTheme: { light: { "cal-brand": "#17936b" }, dark: { "cal-brand": "#17936b" } }, layout: "month_view" });
      } catch {
        /* le lien direct reste utilisable */
      }
    })();
  }, []);
  return (
    <a
      href={`${CAL_ORIGIN}/${CAL_LINK}`}
      data-cal-namespace={CAL_NS}
      data-cal-link={CAL_LINK}
      data-cal-origin={CAL_ORIGIN}
      data-cal-config='{"layout":"month_view"}'
      className={className}
    >
      {children}
    </a>
  );
}

export default function Formulaire() {
  const [f, setF] = useState({ prenom: "", societe: "", telephone: "", zone: "", capacite: "" });
  const [statut, setStatut] = useState<Statut>("repos");
  const [message, setMessage] = useState("");

  const maj = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF((x) => ({ ...x, [k]: e.target.value }));

  const envoyer = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatut("envoi");
    setMessage("");
    try {
      const r = await fetch("/api/demande", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(f),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.erreur || "Envoi impossible");
      setStatut("ok");
    } catch (err) {
      setStatut("erreur");
      setMessage(err instanceof Error ? err.message : "Envoi impossible");
    }
  };

  if (statut === "ok") {
    return (
      <div className="rounded-card bg-surface border border-stroke p-6 sm:p-8 text-center">
        <div className="font-display text-display-sm mb-2">C&apos;est noté.</div>
        <p className="text-muted">Enzo vous rappelle dans la journée (jours ouvrés) pour voir si votre zone est libre.</p>
      </div>
    );
  }

  const champ = "w-full h-12 px-4 rounded-xl border border-stroke bg-surface text-[16px] focus:outline-none focus:border-emerald";
  return (
    <form onSubmit={envoyer} className="rounded-card bg-surface border border-stroke p-5 sm:p-8 space-y-3 shadow-ds-md">
      <div className="grid sm:grid-cols-2 gap-3">
        <input required placeholder="Prénom" value={f.prenom} onChange={maj("prenom")} className={champ} autoComplete="given-name" />
        <input placeholder="Entreprise" value={f.societe} onChange={maj("societe")} className={champ} autoComplete="organization" />
      </div>
      <input required type="tel" placeholder="Téléphone" value={f.telephone} onChange={maj("telephone")} className={champ} autoComplete="tel" inputMode="tel" />
      <input required placeholder="Votre zone (ville ou département)" value={f.zone} onChange={maj("zone")} className={champ} />
      <select required value={f.capacite} onChange={maj("capacite")} className={champ}>
        <option value="" disabled>Chantiers en plus possibles par mois</option>
        <option value="1-2">1 à 2 chantiers</option>
        <option value="3-5">3 à 5 chantiers</option>
        <option value="6+">6 chantiers et plus</option>
      </select>
      <button
        type="submit"
        disabled={statut === "envoi"}
        className="w-full h-12 rounded-pill bg-ink text-white font-semibold hover:bg-emerald-dark transition-colors disabled:opacity-60"
      >
        {statut === "envoi" ? "Envoi…" : "Être rappelé"}
      </button>
      {statut === "erreur" && <p className="text-sm text-danger text-center">{message}. Réessayez, ou réservez un créneau ci-dessus.</p>}
      <p className="text-xs text-faint text-center">
        Vos informations servent uniquement à vous rappeler. <a href="/privacy" className="underline">Confidentialité</a>
      </p>
    </form>
  );
}
