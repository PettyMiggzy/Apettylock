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
  let chatRef = "";
  let page = "";
  try {
    const body = await req.json();
    chatRef = typeof body?.ref === "string" && /^[A-Z0-9]{6}$/.test(body.ref) ? body.ref : "";
    page = typeof body?.page === "string" ? body.page.slice(0, 200) : "";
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

  // If a model is overloaded or down, try the next one before giving up.
  // Backups "think" before answering, so they get room for that and are told to skip it.
  const models = [
    { model: process.env.VENICE_CHAT_MODEL || "z-ai-glm-5-3-flash", max_tokens: 2000, thinks: true },
    { model: "qwen3-next-80b", max_tokens: 220, thinks: false },
    { model: "gemini-3-8-flash", max_tokens: 2000, thinks: true },
  ];
  let res: Response | null = null;
  for (const { model, max_tokens, thinks } of models) {
    res = await fetch("https://api.venice.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.VENICE_API_KEY ?? ""}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        max_tokens,
        temperature: 0.4,
        messages: [{ role: "system", content: systemPrompt() }, ...messages],
        venice_parameters: { include_venice_system_prompt: false, ...(thinks ? { strip_thinking_response: true } : {}) },
      }),
    }).catch((e) => {
      console.error("venice chat fetch failed", model, e);
      return null;
    });
    if (res?.ok) break;
    if (res) console.error("venice chat error", model, res.status, await res.text().catch(() => ""));
    // a bad key won't get better on another model; anything else, try the next one
    if (res && (res.status === 401 || res.status === 403)) break;
  }

  if (!res || !res.ok) {
    return Response.json(
      { reply: "My brain's jammed for a sec. Tap Call and a real person will help you." },
      { status: 502 },
    );
  }
  const data = await res.json();
  const reply: string =
    data?.choices?.[0]?.message?.content?.trim() ||
    "I'm speechless. Rare. Tap Call and we'll sort you out.";
  // keep a copy so the owners can check what Petty quoted
  if (chatRef) await saveChat(chatRef, messages[messages.length - 1].content, reply, page);
  return Response.json({ reply });
}

async function saveChat(ref: string, customer: string, petty: string, page: string) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return;
  try {
    const res = await fetch(`${url}/rest/v1/rpc/log_chat`, {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json" },
      body: JSON.stringify({ ref, customer, petty, pg: page || null }),
    });
    if (!res.ok) console.error("chat log failed", res.status, await res.text().catch(() => ""));
  } catch (e) {
    console.error("chat log failed", e);
  }
}
