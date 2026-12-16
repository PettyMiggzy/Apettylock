import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AREAS, BUSINESS, PRICES } from "@/lib/business";

const TRUST = [
  {
    title: "8 years in the business",
    body: "A real locksmith with 8 years of experience shows up. Not a call center, not a guy who bought a kit last week.",
  },
  {
    title: "Former law enforcement",
    body: "One of us spent about 10 years in law enforcement. We check ID and proof of ownership on every single job. Your car stays yours.",
  },
  {
    title: "Family-owned. Woman & minority owned.",
    body: "Local Indy family, husband and wife. You'll know our names, our faces, and our car.",
  },
  {
    title: `${PRICES.discountPct}% off for seniors and veterans`,
    body: "65 or older, or you served? You get 10% off the whole bill. Just show your ID or military/VA ID when we get there.",
  },
  {
    title: "Marked car. Text when we're rolling.",
    body: "Look for the A Petty Locksmith car. We text you when we're on the way, so you're not wondering who's pulling up.",
  },
];

const STEPS = [
  { n: "01", title: "Tap “I'm locked out”", body: "Tell us vehicle or house and where you're at. Your location fills in for you." },
  { n: "02", title: "Get the real price", body: "One all-in number, right there. No “$19 service call” games." },
  { n: "03", title: "We pull up", body: "Marked car, ID on us. Sign a quick authorization on your phone while you wait." },
  { n: "04", title: "You're back in", body: "Non-destructive entry first. Pay the price you were quoted. That's it." },
];

const FAQ = [
  {
    q: "Is $75 really the whole price?",
    a: `Yes. A daytime car lockout inside I-465 is $${PRICES.car.base}, all-in. Nights, weekends and holidays add $${PRICES.afterHours}. Outside I-465 adds a $${PRICES.nearTrip} trip, towns about 25–35 miles out add $${PRICES.midTrip}, and 35–50 miles out add $${PRICES.farTrip}. We tell you the total before we come. If something about the job changes, we stop and ask before anything else happens.`,
  },
  {
    q: "Why do you need my ID?",
    a: "Because we don't open cars or houses for people who don't own them. Bring a photo ID plus your registration, insurance card, lease or a bill with the address. If the papers are inside, we open it and check before we hand it over.",
  },
  {
    q: "Will you damage my car?",
    a: "We use professional wedges and reach tools, go slow, and protect your paint and seals. We take before photos with you so everyone's on the same page. Some cars carry more risk, like frameless windows, and we'll tell you before we start.",
  },
  {
    q: "My kid or pet is locked in the car.",
    a: "If there's any danger from heat, cold or distress, call 911 right now. Then call us. Kids and pets go to the front of the line, and you never pay the night or weekend charge.",
  },
  {
    q: "Do you have a senior or veteran discount?",
    a: `Yes. Seniors 65 and up and veterans get ${PRICES.discountPct}% off the whole bill. Show your ID, military ID or VA card when we arrive. Thank you for your service.`,
  },
  {
    q: "Who owns A Petty Locksmith?",
    a: "A local husband-and-wife team. We're woman and minority owned. She has 8 years in the locksmith business and he spent about 10 years in law enforcement.",
  },
  {
    q: "Do you do semis and big trucks?",
    a: `Yes. Semis, big rigs, box trucks, pickups, SUVs, vans and cars. If it has a door and you're locked out of it, we handle it. Semis and big rigs are $${PRICES.semi.base} all-in inside I-465, with the same honest night and trip add-ons as everything else.`,
  },
  {
    q: "Do you do rekeys, new locks or car keys?",
    a: "Lockouts first, done right. More services are coming soon. Ask Petty or give us a call.",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/hero-taurus-night.webp"
            alt="A Petty Locksmith car parked on a rainy Indianapolis street at night"
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink" />
          <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_70%_40%,rgba(255,45,149,0.25),transparent),radial-gradient(40%_50%_at_20%_80%,rgba(61,139,255,0.2),transparent)]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-20 pt-14 md:grid-cols-2 md:pt-20">
            <div>
              <p className="mb-4 inline-block rounded-full border border-gold/40 bg-black/40 px-3 py-1 text-xs uppercase tracking-[0.2em] text-gold-light">
                {BUSINESS.name} · {BUSINESS.hours}
              </p>
              <h1 className="neon-script">
                <span className="neon-blue block text-[3.6rem] leading-none sm:text-8xl">Locked out?</span>
                <span className="gold-text mt-2 block text-[2.4rem] leading-tight sm:text-[3.4rem]">
                  We&apos;ve got the key to&nbsp;that.
                </span>
              </h1>
              <p className="mt-5 max-w-md text-lg text-cream/80">
                Residential &amp; automotive lockout services throughout Indianapolis and surrounding areas.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/request" className="btn-gold rounded-xl px-6 py-3 text-base font-extrabold uppercase tracking-wide">
                  Get me back in
                </Link>
                <a href={BUSINESS.phoneHref} className="btn-ghost rounded-xl px-6 py-3 text-base font-semibold">
                  Call {BUSINESS.phoneDisplay}
                </a>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wider text-cream/85">
                {["Woman & minority owned", "8 years experience", "Ex-law enforcement", `${PRICES.discountPct}% off seniors & veterans`].map((b) => (
                  <li key={b} className="rounded-full border border-blue/50 bg-black/40 px-3 py-1">
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <p className="neon-blue font-display text-lg font-bold uppercase tracking-[0.15em]">
                  We pick locks, not pockets.
                </p>
                <p className="mt-1 text-cream/70">Honest service. Straightforward pricing. No hidden fees.</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 text-sm">
                <span className="gold-border rounded-lg bg-black/40 px-3 py-2">
                  🚗 Car <b className="text-gold-light">${PRICES.car.base}</b>
                </span>
                <span className="gold-border rounded-lg bg-black/40 px-3 py-2">
                  🚛 Semi <b className="text-gold-light">${PRICES.semi.base}</b>
                </span>
                <span className="gold-border rounded-lg bg-black/40 px-3 py-2">
                  🏠 House <b className="text-gold-light">${PRICES.home.base}</b>
                </span>
                <span className="gold-border rounded-lg bg-black/40 px-3 py-2">All-in. That&apos;s it.</span>
              </div>
            </div>
            <div className="relative">
              <div className="glow absolute inset-10 rounded-full bg-gold/30 blur-3xl" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/logo-hero.webp"
                alt="A Petty Locksmith neon sign: a winking keyhole, open 24/7"
                className="relative mx-auto w-full max-w-md rounded-3xl shadow-[0_0_60px_-10px_rgba(255,45,149,0.8)]"
              />
            </div>
          </div>
        </section>

        {/* THEM VS US */}
        <section className="haze px-4 py-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center font-display text-3xl font-extrabold sm:text-4xl">
              We&apos;re petty. <span className="gold-text">Our prices aren&apos;t.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-cream/70">
              Indy has a locksmith scam problem. They quote a cheap “service call,” then hit you with the real bill
              when you&apos;re stuck in a parking lot. Here&apos;s the difference.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <Receipt
                title="The other guys"
                tone="bad"
                lines={[
                  ["“Service call” online", "$19"],
                  ["“Labor” you hear about on site", "$111+"],
                  ["Wait for a call center to send someone", "49 min"],
                  ["Business address on the receipt", "none"],
                ]}
                total="$130+ (Indy average)"
              />
              <Receipt
                title="A Petty Locksmith"
                tone="good"
                lines={[
                  ["Car lockout, all-in", `$${PRICES.car.base}`],
                  ["Hidden fees", "$0"],
                  ["Surprises", "$0"],
                  ["Marked car + ID check", "included"],
                ]}
                total={`$${PRICES.car.base}. That's it.`}
              />
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="px-4 py-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              Prices <span className="gold-text">on the page.</span>
            </h2>
            <p className="mt-2 text-cream/70">Imagine that. A locksmith that tells you the price before you call.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              <PriceCard img="/img/car-job.webp" title="Car / truck / SUV" price={PRICES.car.base} note="Cars, trucks, SUVs, vans. Keys locked inside, trunk, lost fob in the car." />
              <PriceCard img="/img/semi-job.webp" title="Semi / big rig" price={PRICES.semi.base} note="Semis, big rigs, box trucks. Truck stop, dock or shoulder, we come to you." />
              <PriceCard img="/img/home-job.webp" title="House lockout" price={PRICES.home.base} note="Front door, back door, apartment. Non-destructive first." />
              <div className="gold-border flex flex-col justify-between rounded-2xl bg-coal p-6">
                <div>
                  <h3 className="font-display text-xl font-bold">Add-ons (the honest kind)</h3>
                  <ul className="mt-4 space-y-3 text-sm text-cream/80">
                    <li className="flex justify-between"><span>Nights 8pm–8am, weekends, holidays</span><b className="text-gold-light">+${PRICES.afterHours}</b></li>
                    <li className="flex justify-between"><span>Outside I-465 (up to 25 mi)</span><b className="text-gold-light">+${PRICES.nearTrip}</b></li>
                    <li className="flex justify-between"><span>Towns 25–35 mi out</span><b className="text-gold-light">+${PRICES.midTrip}</b></li>
                    <li className="flex justify-between"><span>Towns 35–50 mi out</span><b className="text-gold-light">+${PRICES.farTrip}</b></li>
                    <li className="flex justify-between"><span>Seniors 65+ and veterans</span><b className="text-gold-light">{PRICES.discountPct}% off</b></li>
                    <li className="flex justify-between"><span>Kids or pets locked in</span><b className="text-right text-gold-light">front of the line, no night/weekend charge</b></li>
                  </ul>
                </div>
                <p className="mt-6 text-xs text-cream/50">
                  Luxury or frameless-window cars and unusual jobs get quoted on the phone before we roll. Still all-in.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="haze px-4 py-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              How it <span className="gold-text">works</span>
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s) => (
                <div key={s.n} className="gold-border rounded-2xl bg-black/40 p-5">
                  <p className="font-display text-3xl font-extrabold text-gold/70">{s.n}</p>
                  <h3 className="mt-2 font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-cream/70">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY US */}
        <section id="why" className="px-4 py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
                Real people. <span className="gold-text">Real locksmith.</span>
              </h2>
              <div className="mt-8 space-y-6">
                {TRUST.map((t) => (
                  <div key={t.title} className="flex gap-4">
                    <span className="mt-1 h-3 w-3 shrink-0 rotate-45 bg-gold" />
                    <div>
                      <h3 className="font-semibold text-gold-light">{t.title}</h3>
                      <p className="mt-1 text-sm text-cream/75">{t.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/tools.webp" alt="Professional lockout tools" className="gold-border w-full rounded-3xl" />
            </div>
          </div>
        </section>

        {/* EMERGENCY */}
        <section className="px-4">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-violet-deep to-violet/70 p-8 text-center md:flex-row md:text-left">
            <div>
              <h2 className="font-display text-2xl font-extrabold">Kid or pet locked in the car?</h2>
              <p className="mt-1 text-cream/85">
                If there&apos;s any danger, <b>call 911 first</b>. Then call us. They go to the front of the line, and we never charge extra for nights or weekends.
              </p>
            </div>
            <a href={BUSINESS.phoneHref} className="btn-gold shrink-0 rounded-xl px-6 py-3 font-extrabold">
              Call now
            </a>
          </div>
        </section>

        {/* AREAS */}
        <section id="areas" className="relative mt-20 overflow-hidden px-4 py-24">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/skyline.webp" alt="Indianapolis skyline at dusk" className="absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
          <div className="relative mx-auto max-w-5xl">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              Indy and <span className="gold-text">50 miles out</span>
            </h2>
            <p className="mt-2 text-cream/70">From downtown to the burbs. If you&apos;re close, we&apos;re closer.</p>
            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-gold-light">Inside I-465, no trip fee</p>
                <p className="mt-3 leading-7 text-cream/85">{AREAS.core.join(" · ")}</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-gold-light">Outside I-465, +${PRICES.nearTrip}</p>
                <p className="mt-3 leading-7 text-cream/85">{AREAS.near.join(" · ")}</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-gold-light">25–35 mi, +${PRICES.midTrip}</p>
                <p className="mt-3 leading-7 text-cream/85">{AREAS.mid.join(" · ")}</p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-gold-light">35–50 mi, +${PRICES.farTrip}</p>
                <p className="mt-3 leading-7 text-cream/85">{AREAS.far.join(" · ")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="px-4 py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              Questions? <span className="gold-text">Fair.</span>
            </h2>
            <div className="mt-8 space-y-3">
              {FAQ.map((f) => (
                <details key={f.q} className="gold-border group rounded-2xl bg-coal p-5">
                  <summary className="cursor-pointer list-none font-semibold marker:hidden">
                    <span className="mr-2 text-gold transition group-open:rotate-45 inline-block">+</span>
                    {f.q}
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-cream/75">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="haze px-4 py-20 text-center">
          <h2 className="font-display text-4xl font-extrabold">
            Still locked out? <span className="gold-text">Couldn&apos;t be you.</span>
          </h2>
          <p className="mt-3 text-cream/70">Not for long, anyway.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/request" className="btn-gold rounded-xl px-6 py-3 font-extrabold">
              I&apos;m locked out
            </Link>
            <a href={BUSINESS.phoneHref} className="btn-ghost rounded-xl px-6 py-3 font-semibold">
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Receipt({
  title,
  lines,
  total,
  tone,
}: {
  title: string;
  lines: [string, string][];
  total: string;
  tone: "good" | "bad";
}) {
  const good = tone === "good";
  return (
    <div
      className={`relative rounded-2xl p-6 font-mono text-sm ${
        good ? "gold-border bg-[#fbf6ea] text-ink shadow-[0_20px_60px_-20px_rgba(217,180,90,0.5)]" : "border border-white/10 bg-smoke/70 text-cream/60"
      }`}
    >
      <p className={`mb-4 text-center font-sans text-base font-bold ${good ? "" : "line-through decoration-red-500/70"}`}>{title}</p>
      <ul className="space-y-2">
        {lines.map(([l, v]) => (
          <li key={l} className="flex justify-between gap-4 border-b border-dashed border-current/20 pb-2">
            <span>{l}</span>
            <span className="font-bold">{v}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex justify-between text-base font-bold">
        <span>TOTAL</span>
        <span className={good ? "text-gold-dark" : "text-red-400"}>{total}</span>
      </p>
      {good && (
        <span className="absolute -right-3 -top-3 rotate-12 rounded-md bg-violet px-3 py-1 font-sans text-xs font-extrabold text-white shadow-lg">
          THAT&apos;S IT.
        </span>
      )}
    </div>
  );
}

function PriceCard({ img, title, price, note }: { img: string; title: string; price: number; note: string }) {
  return (
    <div className="gold-border overflow-hidden rounded-2xl bg-coal">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt={title} className="h-40 w-full object-cover" />
      <div className="p-6">
        <h3 className="font-display text-xl font-bold">{title}</h3>
        <p className="mt-2 font-display text-5xl font-extrabold">
          <span className="gold-text">${price}</span>
        </p>
        <p className="text-xs uppercase tracking-widest text-cream/50">all-in, daytime</p>
        <p className="mt-3 text-sm text-cream/75">{note}</p>
      </div>
    </div>
  );
}
