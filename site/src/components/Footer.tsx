import Link from "next/link";
import { BUSINESS, PRICES } from "@/lib/business";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink px-4 pb-32 pt-12 text-sm text-cream/60">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-extrabold">
            <span className="gold-text">A Petty</span> <span className="text-cream">Locksmith</span>
          </p>
          <p className="mt-2">{BUSINESS.tagline}</p>
          <p className="mt-2">Family-owned · Woman & minority owned · {BUSINESS.city} + {BUSINESS.radius}</p>
        </div>
        <div className="space-y-1">
          <p className="font-semibold text-cream">Get help</p>
          <a href={BUSINESS.phoneHref} className="block hover:text-gold-light">Call {BUSINESS.phoneDisplay}</a>
          <a href={`mailto:${BUSINESS.email}`} className="block hover:text-gold-light">{BUSINESS.email}</a>
          <Link href="/request" className="block hover:text-gold-light">I&apos;m locked out</Link>
          <Link href="/authorize" className="block hover:text-gold-light">Sign service authorization</Link>
        </div>
        <div className="space-y-1">
          <p className="font-semibold text-cream">The fine print (there isn&apos;t much)</p>
          <p>The price we quote is the price you pay. We check ID and proof of ownership on every job. {PRICES.discountPct}% off for seniors 65+ and veterans.</p>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-xs text-cream/40">
        © 2026 {BUSINESS.name}. Photos are illustrations.
      </p>
    </footer>
  );
}
