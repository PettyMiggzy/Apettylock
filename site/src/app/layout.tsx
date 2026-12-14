import type { Metadata, Viewport } from "next";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/lib/business";
import Mascot from "@/components/Mascot";

const cinzel = Cinzel({ subsets: ["latin"], weight: ["600", "800"], variable: "--font-cinzel" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: `${BUSINESS.name} | Car & House Lockouts in Indianapolis`,
  description:
    "Locked out in Indianapolis or the suburbs? One all-in price: $75 car, $85 house. No hidden fees. ID checked, marked car, family-owned. Within 50 miles of Indy.",
  applicationName: BUSINESS.name,
  appleWebApp: { capable: true, title: "Petty Locksmith", statusBarStyle: "black-translucent" },
  openGraph: {
    title: `${BUSINESS.name}: Locked out? Couldn't be us.`,
    description: "Car lockout $75. House lockout $85. All-in. No hidden fees.",
    images: ["/img/logo-hero.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#07060a",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${inter.variable}`}>
      <body className="min-h-dvh antialiased">
        {children}
        <Mascot />
      </body>
    </html>
  );
}
