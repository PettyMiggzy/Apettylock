"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BUSINESS } from "@/lib/business";
import Keyhole from "@/components/Keyhole";

type Msg = { role: "user" | "assistant"; content: string };
type Pose = "idle" | "talking" | "happy";

const GREETING =
  "Locked out? Couldn't be us. But I got you. Car or house? Tell me where you're at.";

const QUICK = [
  "I'm locked out of my car",
  "I'm locked out of my house",
  "How much is it really?",
  "Kid or pet locked in the car",
];

const TEASERS = [
  "Locked out? Couldn't be us. 😉",
  "Psst. Our price is the price.",
  "$19 service call? Be serious.",
  "Keys in the car again? I don't judge. Much.",
  "Need in? I'm right here.",
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    mq.addEventListener("change", update);
    const t = setTimeout(update, 0);
    return () => {
      clearTimeout(t);
      mq.removeEventListener("change", update);
    };
  }, []);
  return reduced;
}

export default function Mascot() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState<string | null>(null);
  const [pose, setPose] = useState<Pose>("idle");
  const [voice, setVoice] = useState(true);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  // short code the customer can read to us so we can pull up this chat
  const [chatRef, setChatRef] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", content: GREETING }]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const greeted = useRef(false);
  const pathname = usePathname();
  const reduced = useReducedMotion();

  // little speech bubble that pops up before anyone clicks
  useEffect(() => {
    if (open) return;
    let i = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const show = () => {
      setTeaser(TEASERS[i++ % TEASERS.length]);
      timers.push(setTimeout(() => setTeaser(null), 4500));
    };
    timers.push(setTimeout(show, 1500));
    const loop = setInterval(show, 9000);
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(loop);
    };
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  function closePanel() {
    setOpen(false);
    audioRef.current?.pause();
    setPose("idle");
  }

  // moving to another page closes the chat so the new page isn't hidden behind it
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    const t = setTimeout(closePanel, 0);
    return () => clearTimeout(t);
  }, [pathname]);

  function openPanel() {
    setOpen(true);
    setTeaser(null);
    if (!greeted.current) {
      greeted.current = true;
      speak(GREETING); // the click counts as a user gesture, so sound is allowed
    }
  }

  async function speak(text: string) {
    if (!voice) return;
    try {
      const res = await fetch("/api/speak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) return;
      const url = URL.createObjectURL(await res.blob());
      audioRef.current?.pause();
      const a = new Audio(url);
      audioRef.current = a;
      setPose("talking");
      a.onended = () => setPose("idle");
      await a.play();
    } catch {
      setPose("idle");
    }
  }

  async function send(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: t }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    setPose("talking");
    const ref = chatRef || makeRef();
    if (!chatRef) setChatRef(ref);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ref,
          page: window.location.pathname,
          messages: next.filter((m, i) => i > 0 || m.role === "user"),
        }),
      });
      const data = await res.json();
      const reply: string = String(data.reply ?? "").replace(/[*_#`]/g, "");
      setMsgs((m) => [...m, { role: "assistant", content: reply }]);
      setPose(/book|button|call|got you/i.test(reply) ? "happy" : "idle");
      speak(reply);
    } catch {
      setMsgs((m) => [
        ...m,
        { role: "assistant", content: "Signal's acting petty. Tap Call and talk to a human." },
      ]);
      setPose("idle");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="pop gold-border flex h-[min(640px,calc(100dvh-7rem))] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl bg-coal/95 shadow-2xl shadow-black/60 backdrop-blur">
          <div className="haze relative flex h-44 shrink-0 items-center justify-center overflow-hidden">
            <Keyhole mood={pose} still={reduced} className="h-[92%] w-auto" />
            <div className="absolute left-3 top-3 flex gap-2">
              <button
                onClick={() => {
                  setVoice((v) => !v);
                  audioRef.current?.pause();
                }}
                className="rounded-full bg-black/60 px-3 py-1 text-xs text-gold-light"
                aria-label={voice ? "Mute Petty" : "Unmute Petty"}
              >
                {voice ? "🔊 Voice on" : "🔇 Voice off"}
              </button>
            </div>
            <button
              onClick={closePanel}
              className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-sm text-cream"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex"}>
                <p
                  className={
                    m.role === "user"
                      ? "max-w-[85%] rounded-2xl rounded-br-sm bg-gold/90 px-3 py-2 text-ink"
                      : "max-w-[85%] rounded-2xl rounded-bl-sm bg-smoke px-3 py-2"
                  }
                >
                  {m.content}
                </p>
              </div>
            ))}
            {busy && <p className="text-xs text-gold-light/70">Petty is typing… dramatically.</p>}
            {chatRef && (
              <p className="pt-1 text-center text-[11px] text-cream/40">
                Chat #{chatRef} · saved so we honor the price Petty quoted
              </p>
            )}
            {msgs.length < 3 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="btn-ghost rounded-full px-3 py-1 text-xs"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 px-4 pb-2">
            <a href={BUSINESS.phoneHref} className="btn-gold rounded-xl py-2 text-center text-sm font-bold">
              Call now
            </a>
            <Link href="/request" onClick={closePanel} className="btn-ghost rounded-xl py-2 text-center text-sm font-semibold">
              I&apos;m locked out
            </Link>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex gap-2 border-t border-white/10 p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Talk to Petty…"
              maxLength={500}
              className="flex-1 rounded-xl bg-smoke px-3 py-2 text-sm outline-none placeholder:text-cream/40 focus:ring-1 focus:ring-gold"
            />
            <button disabled={busy} className="btn-gold rounded-xl px-4 text-sm font-bold disabled:opacity-50">
              Send
            </button>
          </form>
        </div>
      )}

      {!open && (
        <div className="flex items-end gap-2">
          {teaser && (
            <button
              onClick={openPanel}
              className="pop gold-border mb-16 max-w-[210px] rounded-2xl rounded-br-sm bg-coal/95 px-3 py-2 text-left text-sm shadow-xl"
            >
              {teaser}
            </button>
          )}
          <button
            onClick={openPanel}
            aria-label="Chat with Petty, our mascot"
            className="group relative flex flex-col items-center"
          >
            <span className="glow absolute inset-0 rounded-full bg-gold/30 blur-2xl" />
            <span className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-blue bg-ink/90 shadow-[0_0_18px_#3d8bff,inset_0_0_14px_rgba(61,139,255,0.5)] transition group-hover:scale-105 sm:h-32 sm:w-32">
              <Keyhole still={reduced} className="h-[80%] w-auto" />
            </span>
            <span className="relative -mt-3 flex items-center gap-1.5 rounded-full border border-gold/40 bg-coal/95 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-light shadow-lg">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Petty · online
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

function makeRef() {
  // no 0/O or 1/I so it's easy to read over the phone
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
}
