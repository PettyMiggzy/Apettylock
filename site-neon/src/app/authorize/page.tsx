import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuthorizeForm from "./AuthorizeForm";

export const metadata: Metadata = {
  title: "Service authorization | A Petty Locksmith",
  description: "Sign your lockout service authorization on your phone before we arrive.",
  robots: { index: false },
};

export default function AuthorizePage() {
  return (
    <>
      <Header />
      <main className="haze min-h-[80dvh] px-4 py-12">
        <div className="mx-auto max-w-2xl">
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
            Service <span className="gold-text">authorization</span>
          </h1>
          <p className="mt-2 text-cream/70">
            Takes about a minute. It protects you and us, and it means we can get you back in faster when we pull up.
          </p>
          <Suspense fallback={<p className="mt-8 text-cream/60">Loading the form…</p>}>
            <AuthorizeForm />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
