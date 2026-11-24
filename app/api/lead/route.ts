import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import {
  M, ZONES, CAPACITES, METIERS, PHONE_RE,
  isMetier, isZone, isCapacite,
} from "@/lib/questionnaire";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RESEND_FROM = process.env.RESEND_FROM || "CreaLeads <onboarding@crealeads.fr>";
const NOTIFY_EMAIL = process.env.SITE_LEAD_NOTIFY_EMAIL || process.env.ONBOARDING_NOTIFY_EMAIL || "contact.crealeads@gmail.com";

// Limite de débit simple, en mémoire : 5 envois par IP sur 10 minutes.
// Elle vaut par instance du serveur (suffisant contre un robot insistant).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map<string, number[]>();

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // garde-fou mémoire
  return recent.length > MAX_HITS;
}

const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const label = (list: { v: string; label: string }[], v: string) => list.find((x) => x.v === v)?.label ?? v;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  // Piège à robots rempli : on répond comme si tout allait bien, sans rien enregistrer
  if (str(body.site_web)) return NextResponse.json({ ok: true });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "inconnue";
  if (limited(ip)) {
    return NextResponse.json({ ok: false, error: "Trop de demandes, réessayez dans quelques minutes." }, { status: 429 });
  }

  const prenom = str(body.prenom, 80);
  const societe = str(body.societe, 120);
  const telephone = str(body.telephone, 30);
  const { metier, zone, capacite } = body;

  if (!prenom || !PHONE_RE.test(telephone) || !isMetier(metier) || !isZone(zone) || !isCapacite(capacite)) {
    return NextResponse.json({ ok: false, error: "Champs manquants ou invalides." }, { status: 400 });
  }

  const row = {
    prenom,
    societe: societe || null,
    telephone,
    metier,
    zone,
    capacite,
    source: "site",
    user_agent: str(req.headers.get("user-agent"), 400) || null,
    referer: str(req.headers.get("referer"), 400) || null,
  };

  // 1) Écriture en base, uniquement avec la clé service côté serveur
  let saved = false;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && key) {
    const admin = createClient(url, key, { auth: { persistSession: false } });
    const { error } = await admin.from("site_leads").insert(row);
    saved = !error;
    if (error) console.error("[api/lead] insertion site_leads", error.message);
  } else {
    console.error("[api/lead] configuration Supabase manquante");
  }

  // 2) Notification à Enzo, même si l'écriture a échoué (on ne perd pas le prospect)
  let notified = false;
  if (process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const lines: [string, string][] = [
        ["Prénom", prenom],
        ["Entreprise", societe || "—"],
        ["Téléphone", telephone],
        ["Métier", label(METIERS, metier)],
        ["Zone", label(ZONES, zone)],
        ["Capacité", label(CAPACITES, capacite)],
      ];
      const { error } = await resend.emails.send({
        from: RESEND_FROM,
        to: NOTIFY_EMAIL,
        subject: `Questionnaire site — ${prenom}${societe ? ` (${societe})` : ""} · ${M[metier].n}`,
        text: lines.map(([k, v]) => `${k} : ${v}`).join("\n") + (saved ? "" : "\n\n⚠ Non enregistré dans Supabase."),
        html:
          `<table style="font-family:Arial,sans-serif;font-size:15px;border-collapse:collapse">${lines
            .map(([k, v]) => `<tr><td style="padding:4px 14px 4px 0;color:#6D807F">${k}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`)
            .join("")}</table>` + (saved ? "" : `<p style="color:#B3261E">Non enregistré dans Supabase.</p>`),
      });
      notified = !error;
      if (error) console.error("[api/lead] email", error.message);
    } catch (e) {
      console.error("[api/lead] email", e);
    }
  }

  return NextResponse.json({ ok: saved || notified, saved, notified }, { status: saved || notified ? 200 : 500 });
}
