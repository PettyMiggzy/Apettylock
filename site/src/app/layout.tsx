import type { Metadata, Viewport } from "next";
import { Comfortaa, Inter, Neonderthaw } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/lib/business";
import Mascot from "@/components/Mascot";

const comfortaa = Comfortaa({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-comfortaa" });
const neon = Neonderthaw({ subsets: ["latin"], weight: "400", variable: "--font-neon" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: `${BUSINESS.name} | Car & House Lockouts in Indianapolis`,
  description:
    "Locked out in Indianapolis or the suburbs? One all-in price: $75 car, $85 house. No hidden fees. ID checked, marked car, family-owned. Within 50 miles of Indy.",
  applicationName: BUSINESS.name,
  appleWebApp: { capable: true, title: "Petty Locksmith", statusBarStyle: "black-translucent" },
  openGraph: {
    title: `${BUSINESS.name}: Locked out? We've got the key to that.`,
    description: "We pick locks, not pockets. Car $75, house $85, all-in. No hidden fees.",
    images: ["/img/logo-hero.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#06050a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${comfortaa.variable} ${neon.variable} ${inter.variable}`}>
      <body className="min-h-dvh antialiased">
        {children}
        <Mascot />
      </body>
    </html>
  );
}
