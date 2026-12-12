import type { Metadata } from "next";
import Link from "next/link";

import Header from "@/components/Header";
import ScrollEffects from "@/components/ScrollEffects";

const GARMIN_RESULTS_URL =
  "https://sporthive.com/events/s/1b8c7d6b-c0e0-4099-97c8-d5dde6c16078";

export const metadata: Metadata = {
  title: "Garmin Run 2026 Race Results | HyveSports",
  description:
    "Official race results for the 2026 Garmin Run Marathon Series Philippines, hosted by HyveSports.",
};

export default function Garmin2026RaceResultPage() {
  return (
    <main className="min-h-screen bg-[#08090b] pt-[68px] text-white">
      <Header />

      <ScrollEffects>
      <section data-scroll-reveal className="relative isolate flex min-h-[68vh] items-center overflow-hidden border-b border-white/10 px-5 py-20 sm:px-10 lg:px-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,rgba(33,106,157,0.35),transparent_52%),linear-gradient(120deg,#08090b_20%,#101c28_100%)]"
        />
        <div className="mx-auto w-full max-w-6xl">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.24em] text-[#FFD400]">
              Garmin Run Marathon Series · Philippines · 2026
            </p>
            <h1 className="mt-5 max-w-4xl text-5xl font-black uppercase leading-[0.95] sm:text-7xl lg:text-8xl">
              You showed up.
              <br />
              <span className="text-[#FFD400]">You went beyond.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/65 sm:text-lg">
              Congratulations to every runner who took on the Garmin Run
              Marathon Series Philippines. Your official race results will be
              shared here.
            </p>

            <div className="mt-10 max-w-2xl border border-[#FFD400]/40 bg-white/[0.04] p-6 sm:p-8">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#FFD400]">
                Official results
              </p>
              <h2 className="mt-3 text-2xl font-black uppercase sm:text-3xl">
                Find your official results
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/60">
                View the Garmin Run Marathon Series Philippines results on
                Sporthive.
              </p>
              <a
                href={GARMIN_RESULTS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center justify-center bg-[#FFD400] px-5 text-[10px] font-black uppercase tracking-[0.08em] text-black transition-colors hover:bg-white"
              >
                Open race results <span className="ml-3 text-base">↗</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/garmin2026-racephotos"
                className="inline-flex min-h-12 items-center justify-center bg-[#FFD400] px-6 text-[11px] font-black uppercase tracking-[0.08em] text-black transition-colors hover:bg-white"
              >
                View race photos <span className="ml-3 text-lg">→</span>
              </Link>
              <Link
                href="/events"
                className="inline-flex min-h-12 items-center justify-center border border-white/25 px-6 text-[11px] font-black uppercase tracking-[0.08em] text-white transition-colors hover:border-[#FFD400] hover:text-[#FFD400]"
              >
                Back to events
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section data-scroll-reveal data-scroll-reveal-delay="100" className="border-b border-white/10 px-5 py-12 sm:px-10 lg:px-16">
        <figure className="mx-auto w-full max-w-4xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/events/garmin2.jpg"
            alt="Garmin Run Marathon Series Philippines 2026 artwork"
            className="h-auto w-full object-contain"
          />
        </figure>
      </section>
      </ScrollEffects>

      <div className="mx-auto max-w-6xl px-5 py-8 text-[9px] font-bold uppercase tracking-[0.15em] text-white/35 sm:px-10 lg:px-16">
        HyveSports · Celebrating every finish
      </div>
    </main>
  );
}

