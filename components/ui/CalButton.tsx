"use client";

import { CAL_URL } from "@/lib/offre";
import { consentementDonne, nouvelId, suivre } from "@/lib/meta-client";

// Bouton « Réserver 20 min » : ouvre le calendrier Cal.com dans une fenêtre
// par-dessus la page. Le script Cal.com n'est chargé qu'au premier clic.
// Une réservation confirmée envoie l'événement « Schedule » à Meta, si le
// visiteur a accepté la mesure. Sans JavaScript, le lien ouvre Cal.com.

const NS = "crealeads-20min";
const LIEN = "enzo-crealeads/20min";
const ORIGINE = "https://cal.eu";
const SCRIPT = "https://app.cal.eu/embed/embed.js";

type CalApi = ((...a: unknown[]) => void) & { ns: Record<string, (...a: unknown[]) => void>; loaded?: boolean; q?: unknown[] };
declare global {
  interface Window {
    Cal?: CalApi;
  }
}

let pret: Promise<void> | null = null;

// Chargeur officiel de l'intégration Cal.com, réécrit sans minification
function chargerCal(): Promise<void> {
  if (pret) return pret;
  pret = new Promise((resoudre, rejeter) => {
    const w = window;
    const pousser = (api: { q: unknown[] }, args: unknown) => api.q.push(args);
    if (!w.Cal) {
      const cal = function (...args: unknown[]) {
        const c = w.Cal as CalApi & { q: unknown[] };
        if (!c.loaded) {
          c.ns = {};
          c.q = c.q || [];
          const s = document.createElement("script");
          s.src = SCRIPT;
          s.onload = () => resoudre();
          s.onerror = () => rejeter(new Error("Cal.com indisponible"));
          document.head.appendChild(s);
          c.loaded = true;
        }
        if (args[0] === "init") {
          const api = function (...a: unknown[]) {
            pousser(api as unknown as { q: unknown[] }, a);
          } as unknown as { q: unknown[] } & ((...a: unknown[]) => void);
          api.q = [];
          const ns = args[1];
          if (typeof ns === "string") {
            c.ns[ns] = c.ns[ns] || api;
            pousser(c.ns[ns] as unknown as { q: unknown[] }, args);
            pousser(c, ["initNamespace", ns]);
          } else pousser(c, args);
          return;
        }
        pousser(c, args);
      } as unknown as CalApi & { q: unknown[] };
      w.Cal = cal;
    }
    w.Cal!("init", NS, { origin: ORIGINE });
    const api = w.Cal!.ns[NS];
    api("ui", { theme: "light", cssVarsPerTheme: { light: { "cal-brand": "#12D1C0" } }, layout: "month_view", hideEventTypeDetails: false });
    api("on", {
      action: "bookingSuccessfulV2",
      callback: () => {
        if (!consentementDonne()) return;
        const eventId = nouvelId("rdv");
        suivre("Schedule", eventId, { content_name: "Appel de 20 min" });
        fetch("/api/meta-event", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ evenement: "Schedule", eventId, consentement: true }),
          keepalive: true,
        }).catch(() => {});
      },
    });
  });
  return pret;
}

export default function CalButton({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const ouvrir = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Clic du milieu ou avec une touche : comportement normal du lien
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const secours = window.setTimeout(() => window.open(CAL_URL, "_blank", "noopener"), 5000);
    chargerCal()
      .then(() => {
        window.clearTimeout(secours);
        window.Cal!.ns[NS]("modal", { calLink: LIEN, config: { layout: "month_view", theme: "light" } });
      })
      .catch(() => {
        window.clearTimeout(secours);
        window.open(CAL_URL, "_blank", "noopener");
      });
  };
  return (
    <a href={CAL_URL} target="_blank" rel="noopener noreferrer" onClick={ouvrir} className={className}>
      {children}
    </a>
  );
}
