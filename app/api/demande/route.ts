import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { envoyerConversion } from "@/lib/meta-capi";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Demande de rappel depuis la page d'accueil → table site_leads (dashboard CreaLeads).
// Route et validation reprises de la PR #3 (branche refonte-offre-resine-1000).
// Ajout : conversion Meta « Lead » après consentement.
const s = (v: unknown, max = 120) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ ok: false, erreur: "Service indisponible" }, { status: 503 });

  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const prenom = s(b.prenom, 60);
  const societe = s(b.societe, 120);
  const telephone = s(b.telephone, 30);
  const zone = s(b.zone, 80);
  const capacite = s(b.capacite, 10);

  const chiffres = telephone.replace(/\D/g, "");
  if (!prenom || !zone || !capacite) return NextResponse.json({ ok: false, erreur: "Champs manquants" }, { status: 400 });
  if (chiffres.length < 9 || chiffres.length > 13) return NextResponse.json({ ok: false, erreur: "Numéro de téléphone invalide" }, { status: 400 });
  if (!["1-2", "3-5", "6+"].includes(capacite)) return NextResponse.json({ ok: false, erreur: "Capacité invalide" }, { status: 400 });

  const sb = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await sb.from("site_leads").insert({
    prenom,
    societe: societe || null,
    telephone,
    metier: "Résine de sol",
    zone,
    capacite,
    source: "site-v3",
    user_agent: s(req.headers.get("user-agent"), 300) || null,
    referer: s(req.headers.get("referer"), 300) || null,
  });
  if (error) return NextResponse.json({ ok: false, erreur: "Envoi impossible" }, { status: 500 });

  // Conversion « Lead » vers Meta, seulement si le visiteur a accepté la mesure
  if (b.consentement === true && typeof b.eventId === "string") {
    await envoyerConversion(req, { evenement: "Lead", eventId: b.eventId.slice(0, 80), telephone });
  }
  return NextResponse.json({ ok: true });
}
