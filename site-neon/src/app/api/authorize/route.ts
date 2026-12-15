import { limited } from "@/lib/rate-limit";

// Saves a signed authorization to Supabase through the submit_authorization function
// (see supabase/schema.sql). The public key can only add a checked form, never read one.
// Needs SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY on the server. Without them it answers 503
// and the customer is told to show their signed screen to the technician.
export async function POST(req: Request) {
  if (limited(req, 10, 10 * 60 * 1000)) return new Response(null, { status: 429 });

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return Response.json({ ok: false, reason: "storage not configured" }, { status: 503 });

  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return new Response(null, { status: 400 });
  }
  const str = (v: unknown, n = 200) => (typeof v === "string" ? v.slice(0, n) : "");
  const sig = str(b.signature, 300_000);
  if (!str(b.name) || !str(b.phone) || !sig.startsWith("data:image/png;base64,") || !b.owner || !b.risks || !b.price_ok || !str(b.quoted_price)) {
    return new Response(null, { status: 400 });
  }

  const row = {
    name: str(b.name),
    phone: str(b.phone, 40),
    service: str(b.service, 10),
    vehicle: str(b.vehicle),
    plate: str(b.plate, 20),
    address: str(b.address),
    relation: str(b.relation, 20),
    quoted_price: str(b.quoted_price, 20),
    accepted_owner: true,
    accepted_risks: true,
    accepted_price: true,
    signature_png: sig,
    signed_at: str(b.signed_at, 40) || new Date().toISOString(),
    ip: req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null,
    user_agent: str(req.headers.get("user-agent"), 300),
  };

  const res = await fetch(`${url}/rest/v1/rpc/submit_authorization`, {
    method: "POST",
    headers: { apikey: key, "Content-Type": "application/json" },
    body: JSON.stringify({ f: row }),
  }).catch((e) => {
    console.error("authorize save failed", e);
    return null;
  });
  if (res && !res.ok) console.error("authorize save error", res.status, await res.text().catch(() => ""));

  return Response.json({ ok: !!res?.ok }, { status: res?.ok ? 200 : 502 });
}
