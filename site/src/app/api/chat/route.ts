import { systemPrompt } from "@/lib/persona";
import { limited } from "@/lib/rate-limit";

type Msg = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  if (limited(req, 30, 10 * 60 * 1000)) {
    return Response.json(
      { reply: "Whoa, slow down. Hit the Call button and talk to a real human." },
      { status: 429 },
    );
  }

  let messages: Msg[] = [];
  try {
    const body = await req.json();
    messages = (Array.isArray(body?.messages) ? body.messages : [])
      .filter(
        (m: Msg) =>
          (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string",
      )
      .slice(-12)
      .map((m: Msg) => ({ role: m.role, content: m.content.slice(0, 800) }));
  } catch {
    return Response.json({ reply: "I didn't catch that. Try again?" }, { status: 400 });
  }
  if (!messages.length) {
    return Response.json({ reply: "Say something. I don't bite. I lock." }, { status: 400 });
  }

  const res = await fetch("https://api.venice.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.VENICE_API_KEY ?? ""}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.VENICE_CHAT_MODEL || "qwen3-next-80b",
      max_tokens: 220,
      temperature: 0.8,
      messages: [{ role: "system", content: systemPrompt() }, ...messages],
      venice_parameters: { include_venice_system_prompt: false },
    }),
  }).catch((e) => {
    console.error("venice chat fetch failed", e);
    return null;
  });

  if (!res || !res.ok) {
    if (res) console.error("venice chat error", res.status, await res.text().catch(() => ""));
    return Response.json(
      { reply: "My brain's jammed for a sec. Tap Call and a real person will help you." },
      { status: 502 },
    );
  }
  const data = await res.json();
  const reply: string =
    data?.choices?.[0]?.message?.content?.trim() ||
    "I'm speechless. Rare. Tap Call and we'll sort you out.";
  return Response.json({ reply });
}
