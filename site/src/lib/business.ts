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
  midTrip: 25, // roughly 25–35 miles out
  farTrip: 40, // roughly 35–50 miles out
};

export type Zone = "core" | "mid" | "far";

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
  mid: ["Lebanon", "Shelbyville", "Martinsville", "Pendleton"],
  far: [
    "Anderson",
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

export function zoneOf(town: string): Zone {
  if (AREAS.far.includes(town)) return "far";
  if (AREAS.mid.includes(town)) return "mid";
  return "core";
}

export function quote(
  service: ServiceKey,
  opts: { afterHours: boolean; zone: Zone; kidOrPet?: boolean },
) {
  const lines = [{ label: PRICES[service].label, amount: PRICES[service].base }];
  // kids and pets never pay the night/weekend charge
  if (opts.afterHours && opts.kidOrPet) lines.push({ label: "Night / weekend (kid or pet, waived)", amount: 0 });
  else if (opts.afterHours) lines.push({ label: "Night / weekend", amount: PRICES.afterHours });
  if (opts.zone === "mid") lines.push({ label: "Trip, 25–35 mi", amount: PRICES.midTrip });
  if (opts.zone === "far") lines.push({ label: "Trip, 35–50 mi", amount: PRICES.farTrip });
  return { lines, total: lines.reduce((s, l) => s + l.amount, 0) };
}
