"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AREAS, BUSINESS, isAfterHours, quote, zoneOf, type ServiceKey } from "@/lib/business";

const noop = () => () => {};

export default function RequestForm() {
  const [service, setService] = useState<ServiceKey>("car");
  const [town, setTown] = useState("Indianapolis (inside I-465)");
  const [where, setWhere] = useState("");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);
  const [name, setName] = useState("");
  const [callback, setCallback] = useState("");
  const [details, setDetails] = useState("");
  const [someoneInside, setSomeoneInside] = useState(false);
  const [seniorOrVet, setSeniorOrVet] = useState(false);
  // decided in the browser so it uses the customer's clock
  const after = useSyncExternalStore(noop, isAfterHours, () => false);

  const zone = zoneOf(town);
  const q = useMemo(() => quote(service, { afterHours: after, zone, kidOrPet: someoneInside, seniorOrVet }), [service, after, zone, someoneInside, seniorOrVet]);

  function locate() {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setCoords({ lat: p.coords.latitude, lng: p.coords.longitude });
        setLocating(false);
      },
      () => setLocating(false),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  const mapLink = coords ? `https://maps.google.com/?q=${coords.lat.toFixed(5)},${coords.lng.toFixed(5)}` : "";
  const message = [
    `LOCKOUT REQUEST (${service === "car" ? "VEHICLE" : service === "semi" ? "SEMI" : "HOUSE"})`,
    someoneInside ? "!! KID/PET/PERSON INSIDE !!" : null,
    seniorOrVet ? "Senior/veteran discount (check ID)" : null,
    `Name: ${name || "-"}`,
    `Callback: ${callback || "-"}`,
    `Town: ${town}`,
    where ? `Where: ${where}` : null,
    mapLink ? `GPS: ${mapLink}` : null,
    details ? `Details: ${details}` : null,
    `Quoted all-in: $${q.total}`,
  ]
    .filter(Boolean)
    .join("\n");

  const smsHref = `${BUSINESS.smsHref}?&body=${encodeURIComponent(message)}`;
  const authorizeHref = `/authorize?${new URLSearchParams({
    service,
    price: String(q.total),
    ...(name.trim() ? { name: name.trim() } : {}),
    ...(callback.trim() ? { phone: callback.trim() } : {}),
  })}`;
  const ready = name.trim() && callback.trim() && (where.trim() || coords);

  return (
    <div className="mt-8 space-y-6">
      {someoneInside && (
        <div className="rounded-2xl border border-red-400/50 bg-red-950/50 p-4 text-sm">
          <b>If there is any danger (heat, cold, distress), call 911 now.</b> Then call us. You&apos;re first in line.
          <a href={BUSINESS.phoneHref} className="btn-gold mt-3 block rounded-xl py-2 text-center font-bold">
            Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      )}

      <Field label="What are you locked out of?">
        <div className="grid grid-cols-3 gap-3">
          {(["car", "semi", "home"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setService(s)}
              className={`rounded-2xl p-4 text-left transition ${
                service === s ? "btn-gold" : "gold-border bg-coal hover:bg-smoke"
              }`}
            >
              <span className="text-2xl">{s === "car" ? "🚗" : s === "semi" ? "🚛" : "🏠"}</span>
              <span className="mt-1 block font-bold">{s === "car" ? "Car / truck" : s === "semi" ? "Semi" : "House"}</span>
            </button>
          ))}
        </div>
      </Field>

      <label className="flex items-center gap-3 rounded-2xl bg-coal p-4 text-sm">
        <input
          type="checkbox"
          checked={someoneInside}
          onChange={(e) => setSomeoneInside(e.target.checked)}
          className="h-5 w-5 accent-[#d9b45a]"
        />
        A kid, pet or person is locked inside
      </label>

      <label className="flex items-center gap-3 rounded-2xl bg-coal p-4 text-sm">
        <input
          type="checkbox"
          checked={seniorOrVet}
          onChange={(e) => setSeniorOrVet(e.target.checked)}
          className="h-5 w-5 accent-[#d9b45a]"
        />
        I&apos;m a senior (65+) or a veteran: 10% off
      </label>

      <Field label="Where are you?">
        <div className="space-y-3">
          <button type="button" onClick={locate} className="btn-ghost w-full rounded-xl py-3 font-semibold">
            {coords ? "📍 Location added ✓" : locating ? "Finding you…" : "📍 Use my location"}
          </button>
          <select
            value={town}
            onChange={(e) => setTown(e.target.value)}
            className="w-full rounded-xl bg-smoke px-3 py-3"
          >
            <optgroup label="Inside I-465 (no trip fee)">
              {AREAS.core.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </optgroup>
            <optgroup label="Outside I-465, up to 25 miles (+trip)">
              {AREAS.near.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </optgroup>
            <optgroup label="25–35 miles out (+trip)">
              {AREAS.mid.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </optgroup>
            <optgroup label="35–50 miles out (+trip)">
              {AREAS.far.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </optgroup>
          </select>
          <input
            value={where}
            onChange={(e) => setWhere(e.target.value)}
            placeholder="Address, store or cross streets"
            className="w-full rounded-xl bg-smoke px-3 py-3"
          />
        </div>
      </Field>

      <Field label="Who are we helping?">
        <div className="grid gap-3 sm:grid-cols-2">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="rounded-xl bg-smoke px-3 py-3" />
          <input
            value={callback}
            onChange={(e) => setCallback(e.target.value)}
            placeholder="Your phone number"
            inputMode="tel"
            className="rounded-xl bg-smoke px-3 py-3"
          />
        </div>
        <textarea
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder={service !== "home" ? "Year / make / model / color (optional)" : "Which door? Anything we should know? (optional)"}
          rows={2}
          className="mt-3 w-full rounded-xl bg-smoke px-3 py-3"
        />
      </Field>

      <div className="gold-border rounded-2xl bg-[#fbf6ea] p-5 font-mono text-sm text-ink">
        <p className="mb-3 text-center font-sans font-bold">Your price</p>
        {q.lines.map((l) => (
          <p key={l.label} className="flex justify-between border-b border-dashed border-ink/20 py-1">
            <span>{l.label}</span>
            <span>{l.amount < 0 ? `−$${-l.amount}` : `$${l.amount}`}</span>
          </p>
        ))}
        <p className="mt-2 flex justify-between text-lg font-bold">
          <span>TOTAL</span>
          <span>${q.total}. That&apos;s it.</span>
        </p>
        <p className="mt-2 font-sans text-xs text-ink/60">
          {after ? "Night/weekend rate applied based on your time." : "Daytime rate."} Luxury or frameless-window cars get
          confirmed on the phone first. Bring photo ID (plus senior or military ID for the discount) + proof of ownership.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <a
          href={ready ? smsHref : undefined}
          aria-disabled={!ready}
          className={`btn-gold rounded-xl py-4 text-center font-extrabold ${ready ? "" : "pointer-events-none opacity-40"}`}
        >
          Text my request
        </a>
        <a href={BUSINESS.phoneHref} className="btn-ghost rounded-xl py-4 text-center font-semibold">
          Or call {BUSINESS.phoneDisplay}
        </a>
      </div>
      {!ready && <p className="text-center text-xs text-cream/50">Add your name, number and location to send.</p>}
      <p className="text-center text-xs text-cream/50">
        Want to save time on arrival?{" "}
        <Link href={authorizeHref} className="text-gold-light underline">
          Sign the service authorization now
        </Link>
        .
      </p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gold-light">{label}</p>
      {children}
    </div>
  );
}
