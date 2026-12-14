import { limited } from "@/lib/rate-limit";

export async function POST(req: Request) {
  if (limited(req, 40, 10 * 60 * 1000)) return new Response(null, { status: 429 });

  let text = "";
  try {
    text = String((await req.json())?.text ?? "").slice(0, 500);
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!text.trim()) return new Response(null, { status: 400 });

  const res = await fetch("https://api.venice.ai/api/v1/audio/speech", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.VENICE_API_KEY ?? ""}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.VENICE_TTS_MODEL || "tts-kokoro",
      voice: process.env.VENICE_TTS_VOICE || "am_onyx",
      input: text,
      response_format: "mp3",
    }),
  }).catch(() => null);

  if (!res || !res.ok || !res.body) return new Response(null, { status: 502 });
  return new Response(res.body, {
    headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" },
  });
}
