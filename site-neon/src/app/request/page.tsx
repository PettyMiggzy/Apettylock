import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RequestForm from "./RequestForm";

export const metadata: Metadata = {
  title: "I'm locked out | A Petty Locksmith",
  description: "Get your all-in lockout price instantly and send your location in one tap.",
};

export default function RequestPage() {
  return (
    <>
      <Header />
      <main className="haze min-h-[80dvh] px-4 py-12">
        <div className="mx-auto max-w-xl">
          <h1 className="font-display text-4xl font-extrabold">
            Locked out? <span className="gold-text">Say less.</span>
          </h1>
          <p className="mt-2 text-cream/70">Your price shows up before you even hit send. All-in. No games.</p>
          <RequestForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
