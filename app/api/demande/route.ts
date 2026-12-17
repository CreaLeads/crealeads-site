import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { envoyerConversion } from "@/lib/meta-capi";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Formulaire de la page Contact → table site_leads (écriture serveur, clé service_role).
// Conversion Meta « Lead » seulement si le visiteur a accepté la mesure.
const s = (v: unknown, max = 120) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL; // SUPABASE_URL : nom créé par l'intégration Supabase de Vercel
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ ok: false, erreur: "indisponible" }, { status: 503 });

  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  // Pot de miel : un humain ne remplit jamais ce champ caché
  if (s(b.site)) return NextResponse.json({ ok: true });

  const nom = s(b.nom, 80);
  const metier = s(b.metier, 80);
  const zone = s(b.zone, 80);
  const email = s(b.email, 120).toLowerCase();
  const telephone = s(b.telephone, 30);
  const message = s(b.message, 2000);
  const chiffres = telephone.replace(/\D/g, "");

  if (!nom || !metier || !zone) return NextResponse.json({ ok: false, erreur: "champs" }, { status: 400 });
  if (!EMAIL.test(email)) return NextResponse.json({ ok: false, erreur: "email" }, { status: 400 });
  if (chiffres.length < 9 || chiffres.length > 13) return NextResponse.json({ ok: false, erreur: "telephone" }, { status: 400 });

  const sb = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await sb.from("site_leads").insert({
    prenom: nom,
    telephone,
    email,
    metier,
    zone,
    message: message || null,
    source: s(b.source, 40) || "site-v4-contact",
    user_agent: s(req.headers.get("user-agent"), 300) || null,
    referer: s(req.headers.get("referer"), 300) || null,
  });
  if (error) return NextResponse.json({ ok: false, erreur: "envoi" }, { status: 500 });

  if (b.consentement === true && typeof b.eventId === "string") {
    await envoyerConversion(req, { evenement: "Lead", eventId: b.eventId.slice(0, 80), telephone });
  }
  return NextResponse.json({ ok: true });
}
