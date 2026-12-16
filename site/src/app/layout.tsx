import type { Metadata, Viewport } from "next";
import { Comfortaa, Inter, Neonderthaw } from "next/font/google";
import "./globals.css";
import { AREAS, BUSINESS, PRICES } from "@/lib/business";
import Mascot from "@/components/Mascot";

const comfortaa = Comfortaa({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-comfortaa" });
const neon = Neonderthaw({ subsets: ["latin"], weight: "400", variable: "--font-neon" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.url),
  title: `${BUSINESS.name} | 24/7 Car, Truck, Semi & House Lockouts in Indianapolis`,
  description:
    "Locked out in Indianapolis or within 50 miles? 24/7 lockouts for cars, trucks, SUVs, vans, semis and houses. $75 car, $125 semi, $85 house, all-in. No hidden fees. Woman & minority owned, 10% off seniors & veterans.",
  keywords: [
    "locksmith Indianapolis",
    "car lockout Indianapolis",
    "locked out of car Indianapolis",
    "house lockout Indianapolis",
    "semi truck lockout Indianapolis",
    "truck lockout",
    "24 hour locksmith Indianapolis",
    "emergency locksmith near me",
    "mobile locksmith Indianapolis",
  ],
  alternates: { canonical: "/" },
  applicationName: BUSINESS.name,
  appleWebApp: { capable: true, title: "Petty Locksmith", statusBarStyle: "black-translucent" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: BUSINESS.name,
    title: `${BUSINESS.name}: Locked out? We've got the key to that.`,
    description: "We pick locks, not pockets. Cars, trucks, semis and houses. 24/7 across Indy. All-in prices, no hidden fees.",
    images: ["/img/logo-hero.webp"],
  },
};

// Tells Google exactly who we are, where we work and what we charge.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Locksmith",
  name: BUSINESS.name,
  slogan: BUSINESS.tagline,
  description: "Woman and minority owned, family-run 24/7 lockout service in Indianapolis. 8 years of experience. 10% off for seniors and veterans.",
  url: BUSINESS.url,
  telephone: BUSINESS.phoneHref.replace("tel:", ""),
  email: BUSINESS.email,
  image: `${BUSINESS.url}/img/logo-hero.webp`,
  logo: `${BUSINESS.url}/icon-512.png`,
  priceRange: "$$",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  address: { "@type": "PostalAddress", addressLocality: "Indianapolis", addressRegion: "IN", addressCountry: "US" },
  geo: { "@type": "GeoCoordinates", latitude: 39.7684, longitude: -86.1581 },
  areaServed: [
    { "@type": "GeoCircle", geoMidpoint: { "@type": "GeoCoordinates", latitude: 39.7684, longitude: -86.1581 }, geoRadius: 80467 },
    ...[...new Set([...AREAS.core, ...AREAS.near, ...AREAS.mid, ...AREAS.far].map((n) => n.replace(/ \(.*\)$/, "")))].map(
      (name) => ({ "@type": "City", name: `${name}, IN` }),
    ),
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Lockout services",
    itemListElement: [
      { name: "Car, truck, SUV and van lockout", price: PRICES.car.base },
      { name: "House and apartment lockout", price: PRICES.home.base },
      { name: "Semi truck and big rig lockout", price: PRICES.semi.base },
    ].map((o) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: o.name },
      ...(o.price ? { price: o.price, priceCurrency: "USD" } : {}),
    })),
  },
};

export const viewport: Viewport = {
  themeColor: "#06050a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${comfortaa.variable} ${neon.variable} ${inter.variable}`}>
      <body className="min-h-dvh antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
        <Mascot />
      </body>
    </html>
  );
}
