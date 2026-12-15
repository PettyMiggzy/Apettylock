import Link from "next/link";
import { BUSINESS } from "@/lib/business";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/mascot-avatar.webp" alt="" className="h-9 w-9 rounded-full ring-1 ring-gold/70 shadow-[0_0_12px_rgba(255,45,149,0.7)]" />
          <span className="neon-script whitespace-nowrap text-[1.6rem] leading-none sm:text-3xl">
            <span className="gold-text">A Petty</span> <span className="neon-blue">Locksmith</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-cream/80 md:flex">
          <Link href="/#pricing" className="hover:text-gold-light">Pricing</Link>
          <Link href="/#why" className="hover:text-gold-light">Why us</Link>
          <Link href="/#areas" className="hover:text-gold-light">Areas</Link>
          <Link href="/#faq" className="hover:text-gold-light">FAQ</Link>
        </nav>
        <a href={BUSINESS.phoneHref} className="btn-gold shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold">
          Call {BUSINESS.hours}
        </a>
      </div>
    </header>
  );
}
