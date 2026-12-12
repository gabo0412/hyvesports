import type { Metadata } from "next";
import Link from "next/link";

import Header from "@/components/Header";
import ScrollEffects from "@/components/ScrollEffects";

const FIND_MY_SHOTS_URL =
  "https://findmyshots.com/s/2026-garmin-run-marathon-series-philippines-social";

export const metadata: Metadata = {
  title: "Garmin Run 2026 Race Photos | HyveSports",
  description:
    "Celebrate the runners and relive the 2026 Garmin Run Marathon Series Philippines. Browse race photos on FindMyShots.",
};

const ambassadorSlots = ["01", "02", "03"];

export default function Garmin2026RacePhotosPage() {
  return (
    <main className="min-h-screen bg-[#08090b] pt-[68px] text-white">
      <Header />

      <ScrollEffects>
      <section data-scroll-reveal className="relative isolate overflow-hidden border-b border-white/10 px-5 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_15%,rgba(33,106,157,0.38),transparent_45%),linear-gradient(135deg,#08090b_25%,#13212d_100%)]"
        />
        <div className="mx-auto max-w-6xl">
          <p className="text-[10px] font-black uppercase tracking-[0.24em] text-[#FFD400]">
            Garmin Run Marathon Series · Philippines · 2026
          </p>
          <h1 className="mt-5 max-w-5xl text-5xl font-black uppercase leading-[0.92] sm:text-7xl lg:text-8xl">
            The miles are yours.
            <br />
            <span className="text-[#FFD400]">The memories too.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">
            Congratulations to every runner who crossed the finish line. Find
            your race day moments and celebrate everything you achieved.
          </p>
          <a
            href={FIND_MY_SHOTS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex min-h-14 items-center justify-center bg-[#FFD400] px-7 text-[11px] font-black uppercase tracking-[0.08em] text-black transition-colors hover:bg-white"
          >
            Find your race photos <span className="ml-3 text-lg">↗</span>
          </a>
          <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white/40">
            Opens the official FindMyShots photo collection
          </p>
        </div>
      </section>

      <section data-scroll-reveal data-scroll-reveal-delay="80" className="px-5 py-16 sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD400]">
              Every runner. Every finish.
            </p>
            <h2 className="mt-4 text-3xl font-black uppercase leading-tight sm:text-4xl">
              You made race day unforgettable.
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/60">
              To every first timer, personal best chaser, training partner, and
              supporter: thank you for being part of Garmin Run 2026. These
              moments belong to you.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex min-h-48 flex-col justify-between border border-white/10 bg-white/[0.035] p-6 sm:col-span-2 sm:min-h-56 sm:p-8">
              <span className="text-4xl font-black text-[#FFD400]">01</span>
              <div>
                <p className="text-lg font-black uppercase">Every finish is a victory</p>
                <p className="mt-2 max-w-lg text-sm leading-6 text-white/55">
                  From the first step to the finish line, you brought the
                  spirit of the run to life.
                </p>
              </div>
            </div>
            <div className="min-h-40 border border-white/10 bg-[linear-gradient(145deg,rgba(255,212,0,0.1),transparent_70%)] p-6">
              <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#FFD400]">
                To our community
              </p>
              <p className="mt-4 text-sm font-bold leading-6 text-white/75">
                Thank you for showing up for one another.
              </p>
            </div>
            <div className="min-h-40 border border-white/10 bg-[linear-gradient(145deg,rgba(65,148,202,0.15),transparent_70%)] p-6">
              <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#FFD400]">
                Keep moving
              </p>
              <p className="mt-4 text-sm font-bold leading-6 text-white/75">
                Your next finish line is waiting.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section data-scroll-reveal data-scroll-reveal-delay="80" className="border-y border-white/10 bg-white/[0.025] px-5 py-16 sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD400]">
                Meet the community
              </p>
              <h2 className="mt-3 text-3xl font-black uppercase sm:text-4xl">
                Garmin Run ambassadors
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/50">
              Ambassador portraits and stories will be added here.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {ambassadorSlots.map((number, index) => (
              <div
                key={number}
                className="flex aspect-[4/5] flex-col justify-between border border-dashed border-white/20 bg-[linear-gradient(160deg,rgba(255,255,255,0.045),rgba(255,255,255,0.01))] p-5"
                aria-label={`Garmin Run ambassador photo ${number} coming soon`}
                data-scroll-reveal
                data-scroll-reveal-delay={String(index * 100)}
                data-scroll-reveal-direction={index % 2 === 0 ? "left" : "right"}
              >
                <span className="text-3xl font-black text-white/20">{number}</span>
                <span className="text-[10px] font-black uppercase tracking-[0.16em] text-white/40">
                  Ambassador photo coming soon
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-scroll-reveal data-scroll-reveal-delay="100" className="px-5 py-16 sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 border border-[#FFD400]/35 bg-[#FFD400]/[0.06] p-6 sm:p-9 lg:flex-row lg:items-center">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD400]">
              Your race day gallery
            </p>
            <h2 className="mt-3 max-w-2xl text-2xl font-black uppercase sm:text-3xl">
              Find the moments you came for.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/60">
              Browse the official Garmin Run Marathon Series Philippines photo
              collection on FindMyShots.
            </p>
          </div>
          <a
            href={FIND_MY_SHOTS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center justify-center bg-[#FFD400] px-6 text-[11px] font-black uppercase tracking-[0.08em] text-black transition-colors hover:bg-white"
          >
            Open photo gallery <span className="ml-3 text-lg">↗</span>
          </a>
        </div>

        <div className="mx-auto mt-8 flex max-w-6xl flex-wrap gap-3">
          <Link
            href="/garmin2026-raceresult"
            className="text-[10px] font-black uppercase tracking-[0.1em] text-white/55 transition-colors hover:text-[#FFD400]"
          >
            View race results <span aria-hidden="true">→</span>
          </Link>
          <span className="text-white/20" aria-hidden="true">/</span>
          <Link
            href="/events"
            className="text-[10px] font-black uppercase tracking-[0.1em] text-white/55 transition-colors hover:text-[#FFD400]"
          >
            Back to events
          </Link>
        </div>
      </section>
      </ScrollEffects>
    </main>
  );
}

