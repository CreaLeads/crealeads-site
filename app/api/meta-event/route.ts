import { NextResponse } from "next/server";
import { envoyerConversion } from "@/lib/meta-capi";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Événement « Schedule » (rendez-vous réservé sur Cal.com) envoyé à l'API
// Conversions. Le Lead, lui, part directement de /api/demande.
export async function POST(req: Request) {
  // Seulement depuis le site lui-même
  const origine = req.headers.get("origin");
  if (origine && new URL(origine).host !== new URL(req.url).host) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const eventId = typeof b.eventId === "string" ? b.eventId.slice(0, 80) : "";
  if (b.consentement !== true || b.evenement !== "Schedule" || !eventId) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const ok = await envoyerConversion(req, { evenement: "Schedule", eventId });
  return NextResponse.json({ ok });
}
