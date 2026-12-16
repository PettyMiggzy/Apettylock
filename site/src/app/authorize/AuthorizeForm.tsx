"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

const RISKS = [
  "Light scuffs or marks on paint, trim, door frame or weather stripping",
  "Slight flex of the door frame or window seal",
  "Marks on interior panels, buttons or handles from the reach tool",
  "Wear or marks on the lock face or keyway",
  "On homes: marks on the door, frame, trim or weather seal",
];

type Status = "idle" | "saving" | "saved" | "local";

export default function AuthorizeForm() {
  // the request page links here with the quote and the customer's details filled in
  const q = useSearchParams();
  const [f, setF] = useState(() => ({
    name: q.get("name")?.slice(0, 200) ?? "",
    phone: q.get("phone")?.slice(0, 40) ?? "",
    service: q.get("service") === "home" ? "home" : q.get("service") === "semi" ? "semi" : "car",
    vehicle: "",
    plate: "",
    address: "",
    relation: "owner",
    price: (q.get("price") ?? "").replace(/[^0-9.]/g, "").slice(0, 8),
  }));
  const quoted = Boolean(q.get("price"));
  const [checks, setChecks] = useState({ owner: false, risks: false, price: false });
  const [status, setStatus] = useState<Status>("idle");
  const [signedAt, setSignedAt] = useState("");
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);
  const [hasSig, setHasSig] = useState(false);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ratio = window.devicePixelRatio || 1;
    c.width = c.offsetWidth * ratio;
    c.height = c.offsetHeight * ratio;
    const ctx = c.getContext("2d")!;
    ctx.scale(ratio, ratio);
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#f3d98b";
  }, []);

  function pos(e: React.PointerEvent<HTMLCanvasElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  function start(e: React.PointerEvent<HTMLCanvasElement>) {
    drawing.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    const ctx = e.currentTarget.getContext("2d")!;
    const p = pos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  }
  function move(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    const ctx = e.currentTarget.getContext("2d")!;
    const p = pos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    setHasSig(true);
  }
  function clearSig() {
    const c = canvas.current!;
    c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
    setHasSig(false);
  }

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF((s) => ({ ...s, [k]: e.target.value }));

  const ready =
    f.name.trim() && f.phone.trim() && f.price.trim() && checks.owner && checks.risks && checks.price && hasSig;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!ready) return;
    setStatus("saving");
    const at = new Date().toISOString();
    setSignedAt(at);
    const payload = {
      ...f,
      quoted_price: f.price,
      owner: checks.owner,
      risks: checks.risks,
      price_ok: checks.price,
      signature: canvas.current!.toDataURL("image/png"), signed_at: at };
    try {
      const res = await fetch("/api/authorize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setStatus(res.ok ? "saved" : "local");
    } catch {
      setStatus("local");
    }
  }

  if (status === "saved" || status === "local") {
    return (
      <div className="gold-border mt-8 rounded-2xl bg-coal p-6">
        <p className="font-display text-2xl font-extrabold gold-text">Signed. You&apos;re all set.</p>
        <p className="mt-2 text-sm text-cream/75">
          {f.name} · {f.service === "home" ? "Home" : f.service === "semi" ? "Semi" : "Vehicle"} · {new Date(signedAt).toLocaleString()}
        </p>
        {status === "local" && (
          <p className="mt-3 text-sm text-gold-light">
            Couldn&apos;t reach our system just now. Keep this screen open or screenshot it and show it to your technician.
          </p>
        )}
        <p className="mt-3 text-sm text-cream/75">
          When we arrive, have your photo ID and proof of ownership ready (registration, insurance card, lease or a bill).
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-6 text-sm">
      <Section title="1. You">
        <div className="grid gap-3 sm:grid-cols-2">
          <input required value={f.name} onChange={set("name")} placeholder="Full name (as on your ID)" className="rounded-xl bg-smoke px-3 py-3" />
          <input required value={f.phone} onChange={set("phone")} placeholder="Phone" inputMode="tel" className="rounded-xl bg-smoke px-3 py-3" />
        </div>
      </Section>

      <Section title="2. What we're opening">
        <select value={f.service} onChange={set("service")} className="w-full rounded-xl bg-smoke px-3 py-3">
          <option value="car">Vehicle</option>
          <option value="semi">Semi / big rig</option>
          <option value="home">Home / building</option>
        </select>
        {f.service !== "home" ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <input value={f.vehicle} onChange={set("vehicle")} placeholder="Year / make / model / color" className="rounded-xl bg-smoke px-3 py-3" />
            <input value={f.plate} onChange={set("plate")} placeholder="License plate" className="rounded-xl bg-smoke px-3 py-3" />
          </div>
        ) : (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <input value={f.address} onChange={set("address")} placeholder="Address" className="rounded-xl bg-smoke px-3 py-3" />
            <select value={f.relation} onChange={set("relation")} className="rounded-xl bg-smoke px-3 py-3">
              <option value="owner">I own it</option>
              <option value="renter">I rent it</option>
              <option value="manager">Property manager / agent</option>
            </select>
          </div>
        )}
        <label className="mt-3 block">
          <span className="mb-1 block text-xs uppercase tracking-widest text-gold-light">
            {quoted ? "Your quoted total (all-in)" : "Quoted total price, all-in"}
          </span>
          <span className="flex items-center rounded-xl bg-smoke px-3 focus-within:ring-1 focus-within:ring-gold">
            <span className="text-lg font-bold text-gold-light">$</span>
            <input
              required
              value={f.price}
              onChange={(e) => setF((s) => ({ ...s, price: e.target.value.replace(/[^0-9.]/g, "").slice(0, 8) }))}
              placeholder="The total we quoted you"
              inputMode="decimal"
              className="w-full bg-transparent px-2 py-3 text-lg font-bold outline-none"
            />
          </span>
        </label>
      </Section>

      <Section title="3. The fine print, in plain English">
        <p className="text-cream/80">
          Our tools touch your door, paint, glass and seals. <b>Even when the work is done carefully and correctly</b>, these
          can sometimes happen:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-cream/75">
          {RISKS.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <p className="mt-3 text-cream/75">
          Some vehicles carry extra risk (frameless windows, old or brittle seals, aftermarket tint, prior damage, side curtain
          airbags). We&apos;ll tell you if yours is higher-risk, and you can say no at no charge before we start.
        </p>
        <p className="mt-3 text-cream/75">
          <b>Release:</b> You agree A Petty Locksmith isn&apos;t responsible for the minor cosmetic wear listed above when the
          service is done properly, or for damage that was already there. This does <b>not</b> cover damage caused by our
          negligence. We carry insurance for that. If you think something was damaged, tell us within 48 hours and let us
          look before it&apos;s repaired (unless it&apos;s an emergency).
        </p>
      </Section>

      <Section title="4. Confirm">
        {[
          ["owner", "I own this vehicle/property or have the legal right to enter it, and I'll show photo ID and proof before keys or access are handed over."],
          ["risks", "I read the fine print above and accept the minor cosmetic risks of proper non-destructive entry."],
          ["price", "I agree to the quoted price. If the job changes, A Petty Locksmith will stop and get my OK on any new price first."],
        ].map(([k, label]) => (
          <label key={k} className="mb-3 flex gap-3 rounded-xl bg-smoke/70 p-3">
            <input
              type="checkbox"
              checked={checks[k as keyof typeof checks]}
              onChange={(e) => setChecks((c) => ({ ...c, [k]: e.target.checked }))}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[#d9b45a]"
            />
            <span className="text-cream/85">{label}</span>
          </label>
        ))}
        <p className="mt-4 mb-2 text-xs uppercase tracking-widest text-gold-light">Sign here</p>
        <canvas
          ref={canvas}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={() => (drawing.current = false)}
          onPointerLeave={() => (drawing.current = false)}
          className="gold-border h-36 w-full touch-none rounded-xl bg-black/50"
        />
        <button type="button" onClick={clearSig} className="mt-2 text-xs text-cream/50 underline">
          Clear signature
        </button>
      </Section>

      <button
        disabled={!ready || status === "saving"}
        className="btn-gold w-full rounded-xl py-4 text-base font-extrabold disabled:opacity-40"
      >
        {status === "saving" ? "Saving…" : "Sign & authorize"}
      </button>
      <p className="text-center text-xs text-cream/40">
        Draft form. Final wording pending legal review.
      </p>
    </form>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="gold-border rounded-2xl bg-coal/80 p-5">
      <p className="mb-3 font-display text-lg font-bold">{title}</p>
      {children}
    </div>
  );
}
