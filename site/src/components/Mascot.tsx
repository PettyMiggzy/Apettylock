"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BUSINESS } from "@/lib/business";

type Msg = { role: "user" | "assistant"; content: string };
type Pose = "padlock" | "sideeye" | "talking" | "thumbsup";

const GREETING =
  "Locked out? Couldn't be us. But I got you. Car or house? Tell me where you're at.";

const QUICK = [
  "I'm locked out of my car",
  "I'm locked out of my house",
  "How much is it really?",
  "Kid or pet locked in the car",
];

// Petty's little "life" loop: each clip comes with lines that fit what he's doing.
const CLIPS = [
  {
    src: "/video/petty-rekey.mp4",
    poster: "/video/petty-rekey.jpg",
    doing: "rekeying a lock",
    lines: ["Rekeying this one real quick. Yours next?", "Locked out? Couldn't be us."],
  },
  {
    src: "/video/petty-idle.mp4",
    poster: "/video/petty-idle.jpg",
    doing: "waiting on you",
    lines: ["Psst. Our price is the price.", "Need in? I'm right here."],
  },
  {
    src: "/video/petty-keys.mp4",
    poster: "/video/petty-keys.jpg",
    doing: "showing off",
    lines: ["$19 service call? Be serious.", "Keys in the car again? I don't judge. Much."],
  },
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

// Plays the clips one after another, forever, muted.
function LifeLoop({
  clip,
  onEnded,
  className,
  still,
}: {
  clip: (typeof CLIPS)[number];
  onEnded: () => void;
  className: string;
  still: boolean;
}) {
  if (still) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={clip.poster} alt="" className={className} />;
  }
  return (
    <video
      key={clip.src}
      src={clip.src}
      poster={clip.poster}
      autoPlay
      muted
      playsInline
      preload="auto"
      onEnded={onEnded}
      className={className}
    />
  );
}

export default function Mascot() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState<string | null>(null);
  const [pose, setPose] = useState<Pose>("padlock");
  const [showVideo, setShowVideo] = useState(false);
  const [voice, setVoice] = useState(true);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", content: GREETING }]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const greeted = useRef(false);
  const pathname = usePathname();
  const [clipIdx, setClipIdx] = useState(0);
  const lineIdx = useRef(0);
  const reduced = useReducedMotion();
  const clip = CLIPS[clipIdx];
  const nextClip = () => setClipIdx((i) => (i + 1) % CLIPS.length);

  // with reduced motion there are no "ended" events, so step through the stills on a timer
  useEffect(() => {
    if (!reduced) return;
    const t = setInterval(() => setClipIdx((i) => (i + 1) % CLIPS.length), 8000);
    return () => clearInterval(t);
  }, [reduced]);

  // speech bubble that matches whatever he's doing right now
  useEffect(() => {
    if (open) return;
    const c = CLIPS[clipIdx];
    const line = c.lines[lineIdx.current++ % c.lines.length];
    const show = setTimeout(() => setTeaser(line), clipIdx === 0 && lineIdx.current === 1 ? 1500 : 600);
    const hide = setTimeout(() => setTeaser(null), 4500);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [clipIdx, open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  function closePanel() {
    setOpen(false);
    audioRef.current?.pause();
    videoRef.current?.pause();
    setShowVideo(false);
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
      setShowVideo(true); // the click counts as a user gesture, so sound is allowed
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
      a.onended = () => setPose("sideeye");
      await a.play();
    } catch {
      setPose("sideeye");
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
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m, i) => i > 0 || m.role === "user") }),
      });
      const data = await res.json();
      const reply: string = String(data.reply ?? "").replace(/[*_#`]/g, "");
      setMsgs((m) => [...m, { role: "assistant", content: reply }]);
      setPose(/book|button|call|on the way|got you/i.test(reply) ? "thumbsup" : "sideeye");
      speak(reply);
    } catch {
      setMsgs((m) => [
        ...m,
        { role: "assistant", content: "Signal's acting petty. Tap Call and talk to a human." },
      ]);
      setPose("sideeye");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="pop gold-border flex h-[min(640px,calc(100dvh-7rem))] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl bg-coal/95 shadow-2xl shadow-black/60 backdrop-blur">
          <div className="haze relative flex h-44 shrink-0 items-end justify-center overflow-hidden">
            {showVideo ? (
              <video
                ref={videoRef}
                src="/video/greeting.mp4"
                poster="/video/greeting-poster.jpg"
                autoPlay
                playsInline
                onEnded={() => {
                  setShowVideo(false);
                  setPose("sideeye");
                }}
                className="h-full w-full object-cover"
              />
            ) : pose === "talking" || pose === "thumbsup" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`/img/mascot-${pose}.webp`}
                alt="Petty, the A Petty Locksmith padlock mascot"
                className="floaty h-[115%] w-auto object-contain"
              />
            ) : (
              <LifeLoop clip={clip} onEnded={nextClip} still={reduced} className="h-full w-full object-cover" />
            )}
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
            <span className="glow absolute inset-0 rounded-full bg-violet/50 blur-2xl" />
            <span className="relative block h-24 w-24 overflow-hidden rounded-full bg-ink p-[3px] shadow-2xl shadow-black/70 transition group-hover:scale-105 sm:h-32 sm:w-32 [background:linear-gradient(135deg,#f5d77a,#b8860b,#f5d77a)]">
              <span className="block h-full w-full overflow-hidden rounded-full bg-ink">
                <LifeLoop
                  clip={clip}
                  onEnded={nextClip}
                  still={reduced}
                  className="h-full w-full scale-[1.35] object-cover object-[50%_40%]"
                />
              </span>
            </span>
            <span className="relative -mt-3 flex items-center gap-1.5 rounded-full border border-gold/40 bg-coal/95 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-light shadow-lg">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Petty<span className="hidden sm:inline"> · {clip.doing}</span>
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
