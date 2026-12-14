// One place for every business fact on the site. Change it here and it changes everywhere.

export const BUSINESS = {
  name: "A Petty Locksmith",
  tagline: "We're petty. Our prices aren't.",
  // TODO: replace with the new dedicated business line once it's set up.
  phoneDisplay: "(317) 000-0000",
  phoneHref: "tel:+13170000000",
  smsHref: "sms:+13170000000",
  phoneReady: false,
  city: "Indianapolis, IN",
  radius: "50 miles",
  hours: "24/7",
};

export type ServiceKey = "car" | "home";

export const PRICES = {
  car: { label: "Car lockout", base: 75 },
  home: { label: "House lockout", base: 85 },
  afterHours: 35, // nights (8pm–8am), weekends, holidays
  outerTrip: 25, // 25–50 mile ring
};

export const AREAS = {
  core: [
    "Indianapolis",
    "Carmel",
    "Fishers",
    "Westfield",
    "Noblesville",
    "Zionsville",
    "Greenwood",
    "Avon",
    "Plainfield",
    "Brownsburg",
    "Lawrence",
    "Speedway",
    "Beech Grove",
    "Whitestown",
    "McCordsville",
    "Mooresville",
    "Danville",
    "Greenfield",
    "Franklin",
  ],
  outer: [
    "Anderson",
    "Lebanon",
    "Shelbyville",
    "Martinsville",
    "Pendleton",
    "Tipton",
    "Elwood",
    "Frankfort",
    "Columbus",
    "Bloomington",
    "Crawfordsville",
    "New Castle",
    "Kokomo",
    "Muncie",
  ],
};

export function isAfterHours(d = new Date()) {
  const day = d.getDay();
  const h = d.getHours();
  return day === 0 || day === 6 || h < 8 || h >= 20;
}

export function quote(service: ServiceKey, opts: { afterHours: boolean; outer: boolean }) {
  const lines = [{ label: PRICES[service].label, amount: PRICES[service].base }];
  if (opts.afterHours) lines.push({ label: "Night / weekend", amount: PRICES.afterHours });
  if (opts.outer) lines.push({ label: "Outer-area trip", amount: PRICES.outerTrip });
  return { lines, total: lines.reduce((s, l) => s + l.amount, 0) };
}
