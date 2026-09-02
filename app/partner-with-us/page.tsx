"use client";

import Link from "next/link";
import Header from "@/components/Header";

const sponsorshipPackages = [
  {
    level: "Gold",
    title: "Gold Partner",
    description:
      "Maximum brand exposure and premium partnership benefits.",
    benefits: [
      "Title sponsorship rights",
      "Logo on all event collaterals",
      "On-ground branding (booth, arch, banners)",
      "Featured in press releases & media",
      "Social media & digital exposure",
      "Complimentary race slots",
    ],
    icon: "♔",
  },
  {
    level: "Silver",
    title: "Silver Partner",
    description:
      "Strong brand visibility and valuable engagement.",
    benefits: [
      "Logo on select event collaterals",
      "On-ground branding opportunities",
      "Social media mentions",
      "Media acknowledgements",
      "Complimentary race slots",
    ],
    icon: "★",
  },
  {
    level: "Bronze",
    title: "Bronze Partner",
    description:
      "Build brand awareness and show your support.",
    benefits: [
      "Logo on event website",
      "Social media mentions",
      "On-ground signage",
      "Complimentary race slots",
    ],
    icon: "♢",
  },
];

export default function PartnerWithUsPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      {/* =========================================================
          HERO
      ========================================================== */}
      <section className="relative overflow-hidden bg-black text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-[8%] top-[-25%] h-[170%] w-[90px] -skew-x-[25deg] bg-[#FFD400]/10" />

          <div className="absolute right-0 top-0 h-full w-[42%] bg-[radial-gradient(circle_at_45%_45%,rgba(255,212,0,0.16),transparent_34%),linear-gradient(135deg,#191919,#050505)]" />

          <div className="absolute bottom-[-120px] left-[42%] h-[260px] w-[120px] -rotate-[22deg] bg-[#FFD400]/10" />
        </div>

        <div className="relative mx-auto grid min-h-[350px] max-w-[1440px] lg:grid-cols-2">
          {/* Hero copy */}
          <div className="relative z-10 flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-12 xl:px-16">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[3px] w-7 bg-[#FFD400]" />

              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-white">
                HyveSports
              </p>
            </div>

            <h1 className="max-w-[650px] text-5xl font-black uppercase leading-[0.86] tracking-[-0.05em] sm:text-6xl lg:text-[68px]">
              Partner
              <br />
              <span className="text-[#FFD400]">With Us.</span>
            </h1>

            <p className="mt-6 max-w-[500px] text-sm leading-6 text-white">
              Join hands with HyveSports and be part of creating meaningful
              sporting experiences that inspire communities and elevate brands.
            </p>
          </div>

          {/* Hero visual */}
         {/* Hero visual */}
<div className="relative hidden min-h-[350px] overflow-hidden lg:block">
  <img
    src="/images/partner-with-us.png"
    alt="HyveSports partnership and sporting experience"
    className="absolute inset-0 h-full w-full object-cover"
  />

  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/10" />

  {/* Yellow diagonal accent */}
  <div className="absolute left-[-25px] top-[-10%] h-[120%] w-[14px] rotate-[8deg] bg-[#FFD400]" />

  {/* Bottom branding */}
  <div className="absolute bottom-6 right-8 text-right">
    <p className="text-[8px] font-black uppercase tracking-[0.15em] text-[#FFD400]">
      HYVESPORTS
    </p>

    <p className="mt-1 text-[7px] font-bold uppercase tracking-[0.12em] text-white/70">
      SPORT. COMMUNITY. EXPERIENCE.
    </p>
  </div>
</div>
        </div>
      </section>

      {/* =========================================================
          WAYS TO PARTNER
      ========================================================== */}
      <section className="relative overflow-hidden bg-white px-5 py-10 sm:px-8 lg:px-10 lg:py-12">
        {/* =====================================================
            BACKGROUND TEXTURE
        ====================================================== */}

        {/* Soft yellow glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[-180px] top-[120px] h-[500px] w-[500px] rounded-full bg-[#FFD400]/[0.08] blur-3xl"
        />

        {/* Soft black glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-180px] top-[420px] h-[500px] w-[500px] rounded-full bg-black/[0.035] blur-3xl"
        />

        {/* Large diagonal black shape */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-140px] top-[80px] h-[700px] w-[180px] rotate-[18deg] bg-black/[0.025]"
        />

        {/* Large diagonal yellow accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[-100px] top-[250px] h-[520px] w-[7px] rotate-[18deg] bg-[#FFD400]/30"
        />

        {/* =====================================================
            DOT TEXTURE - TOP RIGHT
        ====================================================== */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[5%] top-[70px] h-[130px] w-[180px] opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle, #000 1.2px, transparent 1.2px)",
            backgroundSize: "14px 14px",
          }}
        />

        {/* =====================================================
            DOT TEXTURE - BOTTOM LEFT
        ====================================================== */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[140px] left-[3%] h-[120px] w-[170px] opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, #FFD400 1.4px, transparent 1.4px)",
            backgroundSize: "13px 13px",
          }}
        />

        {/* =====================================================
            DIAGONAL GRID LINES
        ====================================================== */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[18%] top-[350px] h-[250px] w-[250px] rotate-12 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(45deg, #000 1px, transparent 1px), linear-gradient(-45deg, #000 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1200px]">
          {/* =====================================================
              SECTION HEADING
          ====================================================== */}
          <div className="mb-7 text-center">
            <div className="mb-2 flex items-center justify-center gap-3">
              <span className="h-[3px] w-5 bg-[#FFD400]" />

              <p className="text-[11px] font-black uppercase tracking-[0.13em] text-black">
                Ways To Partner With HyveSports
              </p>

              <span className="h-[3px] w-5 bg-[#FFD400]" />
            </div>

            <div className="mx-auto mt-4 h-px w-20 bg-black/10" />
          </div>

          {/* =====================================================
              TWO FEATURE CARDS
          ====================================================== */}
          <div className="grid gap-5 md:grid-cols-2">
            {/* =================================================
                SPONSORS & BRANDS
            ================================================== */}
            <div
              className="
                group relative flex min-h-[175px] overflow-hidden rounded-md
                bg-black
                shadow-[0_12px_30px_rgba(0,0,0,0.08)]
                transition-all duration-500
                hover:-translate-y-1
                hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)]
              "
            >
              {/* Animated yellow fill */}
              <div
                aria-hidden="true"
                className="
                  absolute inset-0 z-0
                  origin-left
                  -translate-x-full
                  bg-[#FFD400]
                  transition-transform duration-700
                  ease-[cubic-bezier(0.77,0,0.175,1)]
                  group-hover:translate-x-0
                "
              />

              {/* Yellow edge */}
              <div
                aria-hidden="true"
                className="
                  absolute left-0 top-0 z-20 h-full w-1
                  bg-[#FFD400]
                  transition-colors duration-500
                  group-hover:bg-black
                "
              />

              {/* Decorative diagonal */}
              <div
                aria-hidden="true"
                className="
                  absolute -right-12 -top-16 z-[1]
                  h-48 w-24 rotate-[25deg]
                  bg-[#FFD400]/10
                  transition-all duration-700
                  group-hover:bg-black/10
                "
              />

              {/* Content */}
              <div className="relative z-10 flex w-full flex-col justify-center p-6 sm:p-7">
                <div className="flex items-start gap-5">
                  {/* Icon */}
                  <div
                    className="
                      flex h-14 w-14 shrink-0 items-center justify-center
                      rounded-md
                      border border-[#FFD400]
                      text-2xl text-[#FFD400]
                      transition-all duration-500
                      group-hover:border-black
                      group-hover:text-black
                      group-hover:rotate-3
                      group-hover:scale-105
                    "
                  >
                    ♡
                  </div>

                  <div>
                    {/* Title */}
                    <h3
                      className="
                        text-xl font-black uppercase leading-none
                        text-white
                        transition-colors duration-500
                        group-hover:text-black
                      "
                    >
                      For Sponsors &amp; Brands
                    </h3>

                    {/* Description */}
                    <p
                      className="
                        mt-2 max-w-[390px]
                        text-xs leading-5
                        text-white
                        transition-colors duration-500
                        group-hover:text-black
                      "
                    >
                      Increase brand visibility and connect with a highly
                      engaged and passionate sports community.
                    </p>

                    {/* Button */}
                    <Link
                      href="/contact"
                      className="
                        mt-4 inline-flex items-center gap-4
                        bg-black px-4 py-3
                        text-[9px] font-black uppercase
                        text-white
                        ring-1 ring-[#FFD400]
                        transition-all duration-500
                        hover:bg-white
                        hover:text-black
                        group-hover:bg-black
                        group-hover:text-white
                        group-hover:ring-black
                      "
                    >
                      View Sponsorship Opportunities
                      <span
                        className="
                          text-[#FFD400]
                          transition-transform duration-300
                          group-hover:translate-x-1
                        "
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Dot pattern */}
              <div
                aria-hidden="true"
                className="
                  absolute right-[5%] top-[15%] z-[2]
                  h-24 w-24
                  opacity-20
                  transition-opacity duration-500
                  group-hover:opacity-30
                "
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #000 1px, transparent 1px)",
                  backgroundSize: "10px 10px",
                }}
              />
            </div>

            {/* =================================================
                EVENT ORGANIZERS
            ================================================== */}
            <div
              className="
                group relative flex min-h-[175px] overflow-hidden rounded-md
                bg-[#FFD400]
                shadow-[0_12px_30px_rgba(0,0,0,0.08)]
                transition-all duration-500
                hover:-translate-y-1
                hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)]
              "
            >
              {/* Animated black fill */}
              <div
                aria-hidden="true"
                className="
                  absolute inset-0 z-0
                  origin-left
                  -translate-x-full
                  bg-black
                  transition-transform duration-700
                  ease-[cubic-bezier(0.77,0,0.175,1)]
                  group-hover:translate-x-0
                "
              />

              {/* Black edge */}
              <div
                aria-hidden="true"
                className="
                  absolute right-0 top-0 z-20 h-full w-1
                  bg-black
                  transition-colors duration-500
                  group-hover:bg-[#FFD400]
                "
              />

              {/* Decorative diagonal */}
              <div
                aria-hidden="true"
                className="
                  absolute -right-12 -top-16 z-[1]
                  h-48 w-24 rotate-[25deg]
                  bg-black/10
                  transition-all duration-700
                  group-hover:bg-[#FFD400]/10
                "
              />

              {/* Content */}
              <div className="relative z-10 flex w-full flex-col justify-center p-6 sm:p-7">
                <div className="flex items-start gap-5">
                  {/* Icon */}
                  <div
                    className="
                      flex h-14 w-14 shrink-0 items-center justify-center
                      rounded-md
                      border border-black
                      text-2xl text-black
                      transition-all duration-500
                      group-hover:border-[#FFD400]
                      group-hover:text-[#FFD400]
                      group-hover:-rotate-3
                      group-hover:scale-105
                    "
                  >
                    ▣
                  </div>

                  <div>
                    {/* Title */}
                    <h3
                      className="
                        text-xl font-black uppercase leading-none
                        text-black
                        transition-colors duration-500
                        group-hover:text-white
                      "
                    >
                      For Event Organizers
                    </h3>

                    {/* Description */}
                    <p
                      className="
                        mt-2 max-w-[390px]
                        text-xs leading-5
                        text-black
                        transition-colors duration-500
                        group-hover:text-white
                      "
                    >
                      Looking for a reliable partner to manage and produce your
                      next sporting event? We&apos;ve got you covered.
                    </p>

                    {/* Button */}
                    <Link
                      href="/contact"
                      className="
                        mt-4 inline-flex items-center gap-4
                        bg-black px-4 py-3
                        text-[9px] font-black uppercase
                        text-white
                        transition-all duration-500
                        hover:bg-white
                        hover:text-black
                        group-hover:bg-[#FFD400]
                        group-hover:text-black
                      "
                    >
                      Explore Our Services
                      <span
                        className="
                          text-[#FFD400]
                          transition-all duration-300
                          group-hover:text-black
                          group-hover:translate-x-1
                        "
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Decorative dots */}
              <div
                aria-hidden="true"
                className="
                  absolute bottom-5 right-8 z-[2]
                  h-20 w-24
                  opacity-20
                  transition-all duration-500
                  group-hover:opacity-30
                "
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #000 1.2px, transparent 1.2px)",
                  backgroundSize: "11px 11px",
                }}
              />
            </div>
          </div>

          {/* =====================================================
              SPONSORSHIP PACKAGES
          ====================================================== */}
          <div className="relative mt-12">
            <div className="mb-1 flex items-center justify-center gap-3">
              <span className="h-[3px] w-5 bg-[#FFD400]" />

              <h2 className="text-2xl font-black uppercase leading-none">
                Sponsorship Packages
              </h2>

              <span className="h-[3px] w-5 bg-[#FFD400]" />
            </div>

            <p className="text-center text-xs text-black">
              Tailored packages to help your brand stand out.
            </p>
          </div>

          {/* =====================================================
              PACKAGE CARDS
          ====================================================== */}
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {sponsorshipPackages.map((packageItem) => (
              <div
                key={packageItem.level}
                className="
                  group relative overflow-hidden rounded-md
                  border border-black/10
                  bg-white
                  shadow-[0_10px_30px_rgba(0,0,0,0.05)]
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-[#FFD400]
                  hover:shadow-[0_16px_35px_rgba(0,0,0,0.09)]
                "
              >
                {/* Yellow top line */}
                <div className="h-1 w-full bg-[#FFD400]" />

                <div className="grid grid-cols-[64px_1fr]">
                  {/* Level */}
                  <div className="flex flex-col items-center justify-center border-r border-black/10 px-2 py-5">
                    <span className="text-2xl text-[#FFD400]">
                      {packageItem.icon}
                    </span>

                    <p className="mt-2 text-[10px] font-black uppercase">
                      {packageItem.level}
                    </p>
                  </div>

                  {/* Details */}
                  <div className="p-5">
                    <h3 className="text-base font-black uppercase">
                      {packageItem.title}
                    </h3>

                    <p className="mt-1 text-[10px] leading-4 text-black">
                      {packageItem.description}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {packageItem.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2 text-[9px] leading-4 text-black"
                        >
                          <span className="mt-[4px] h-[5px] w-[5px] shrink-0 rounded-full bg-[#FFD400]" />

                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className="
                        mt-5 flex items-center justify-center gap-3
                        bg-black px-4 py-3
                        text-[9px] font-black uppercase text-white
                        transition-all
                        hover:bg-[#FFD400]
                        hover:text-black
                      "
                    >
                      Get Proposal
                      <span className="text-[#FFD400]">→</span>
                    </Link>
                  </div>
                </div>

                {/* Decorative corner */}
                <div
                  className="
                    absolute bottom-0 right-0
                    h-10 w-10
                    translate-x-5 translate-y-5
                    rotate-45
                    bg-[#FFD400]/20
                    transition-all duration-300
                    group-hover:bg-[#FFD400]/40
                  "
                />
              </div>
            ))}
          </div>

          {/* =====================================================
              CUSTOM PACKAGE CTA
          ====================================================== */}
          <div className="relative mt-6 overflow-hidden border border-black/10 bg-white px-5 py-5 text-center shadow-[0_8px_25px_rgba(0,0,0,0.04)]">
            {/* Decorative yellow edge */}
            <div className="absolute left-0 top-0 h-full w-1 bg-[#FFD400]" />

            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <p className="text-[10px] text-black">
                Need a custom package? Let&apos;s create something that
                perfectly fits your goals.
              </p>

              <Link
                href="/contact"
                className="
                  border border-[#FFD400]
                  px-6 py-2
                  text-[9px] font-black uppercase text-black
                  transition-all duration-300
                  hover:bg-[#FFD400]
                  hover:-translate-y-0.5
                "
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}