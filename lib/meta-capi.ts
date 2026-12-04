import { createHash } from "crypto";

// API Conversions de Meta (côté serveur). N'est appelée que si le visiteur a
// accepté la mesure, et seulement si les variables d'environnement existent.
// Même event_id que le pixel : Meta dédoublonne les deux envois.

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";
const TOKEN = process.env.META_CAPI_TOKEN || "";
const VERSION = process.env.META_GRAPH_VERSION || "v22.0";
const TEST_CODE = process.env.META_TEST_EVENT_CODE || "";

const sha256 = (v: string) => createHash("sha256").update(v).digest("hex");

// 06 12 34 56 78 → 33612345678 (format attendu par Meta avant hachage)
function telephoneNormalise(t: string) {
  const d = t.replace(/\D/g, "");
  if (d.startsWith("0") && d.length === 10) return `33${d.slice(1)}`;
  if (d.startsWith("0033")) return d.slice(2);
  return d;
}

function cookie(req: Request, nom: string) {
  const m = (req.headers.get("cookie") || "").match(new RegExp(`(?:^|; )${nom}=([^;]+)`));
  return m ? decodeURIComponent(m[1]) : undefined;
}

export async function envoyerConversion(
  req: Request,
  { evenement, eventId, telephone }: { evenement: "Lead" | "Schedule"; eventId: string; telephone?: string }
): Promise<boolean> {
  if (!PIXEL_ID || !TOKEN || !eventId) return false;
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || undefined;
  const user_data: Record<string, unknown> = {
    client_ip_address: ip,
    client_user_agent: req.headers.get("user-agent") || undefined,
    fbp: cookie(req, "_fbp"),
    fbc: cookie(req, "_fbc"),
  };
  if (telephone) user_data.ph = [sha256(telephoneNormalise(telephone))];

  const corps: Record<string, unknown> = {
    data: [
      {
        event_name: evenement,
        event_time: Math.floor(Date.now() / 1000),
        event_id: eventId,
        action_source: "website",
        event_source_url: req.headers.get("referer") || undefined,
        user_data,
      },
    ],
  };
  if (TEST_CODE) corps.test_event_code = TEST_CODE;

  try {
    const r = await fetch(`https://graph.facebook.com/${VERSION}/${PIXEL_ID}/events?access_token=${encodeURIComponent(TOKEN)}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(corps),
      signal: AbortSignal.timeout(4000),
    });
    if (!r.ok) console.error("[meta-capi]", evenement, r.status, await r.text().catch(() => ""));
    return r.ok;
  } catch (e) {
    console.error("[meta-capi]", evenement, e);
    return false;
  }
}
