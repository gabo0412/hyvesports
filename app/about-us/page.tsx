"use client";

import Link from "next/link";
import Header from "@/components/Header";

export default function AboutUsPage() {
  return (
    <main className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-black">
      <Header />

      {/* =====================================================
          HERO / VIDEO
      ====================================================== */}
      <section className="relative w-full max-w-full overflow-hidden bg-black text-white">
        <div className="relative mx-auto grid w-full max-w-[1440px] min-w-0 grid-cols-1 lg:grid-cols-2">

          {/* =================================================
              LEFT HERO
          ================================================== */}
          <div className="relative min-w-0 overflow-hidden bg-black min-h-[560px] sm:min-h-[570px] lg:min-h-[570px]">

            {/* Background Image */}
            <img
              src="/images/hyvesports-about-us-banner.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/70" />

            {/* Additional subtle gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />

            {/* Content */}
            <div className="relative z-10 flex min-h-[560px] w-full min-w-0 flex-col justify-center px-6 py-14 sm:min-h-[570px] sm:px-10 lg:min-h-[570px] lg:px-12 lg:py-16">

              {/* Small label */}
              <div className="mb-4 min-w-0">
                <p className="text-[8px] font-black uppercase tracking-[0.14em] text-white sm:text-[9px] sm:tracking-[0.16em]">
                  About HyveSports
                </p>
              </div>

              {/* Main Heading */}
              <h1
                className="
                  m-0
                  w-full
                  max-w-full
                  min-w-0
                  whitespace-normal
                  break-normal
                  text-[38px]
                  font-black
                  uppercase
                  leading-[0.88]
                  tracking-[-0.045em]
                  text-white
                  sm:text-[60px]
                  sm:leading-[0.84]
                  sm:tracking-[-0.05em]
                  lg:max-w-[650px]
                  lg:text-[72px]
                "
              >
                <span className="block whitespace-nowrap">
                  We Are
                </span>

                <span className="block whitespace-nowrap text-[#FFD400]">
                  HyveSports.
                </span>
              </h1>

              {/* Description */}
              <p
                className="
                  mt-6
                  w-full
                  max-w-full
                  min-w-0
                  text-[11px]
                  font-medium
                  leading-5
                  text-white
                  sm:max-w-[520px]
                  sm:text-[12px]
                  sm:leading-6
                "
              >
                Creating, managing, and delivering premium sporting experiences that bring people, communities, and brands together.

              </p>

              {/* Buttons */}
              <div className="mt-7 flex w-full min-w-0 flex-col items-start gap-2 sm:flex-row sm:flex-wrap">

                <Link
                  href="/events"
                  className="
                    inline-flex
                    min-h-[44px]
                    max-w-full
                    items-center
                    justify-center
                    gap-3
                    bg-[#FFD400]
                    px-6
                    py-3
                    text-[9px]
                    font-black
                    uppercase
                    text-black
                    transition-all
                    duration-300
                    hover:bg-white
                  "
                >
                  Explore Events
                  <span>→</span>
                </Link>

                <Link
                  href="/contact"
                  className="
                    inline-flex
                    min-h-[44px]
                    max-w-full
                    items-center
                    justify-center
                    gap-3
                    border
                    border-white/50
                    px-6
                    py-3
                    text-[9px]
                    font-black
                    uppercase
                    text-white
                    transition-all
                    duration-300
                    hover:border-[#FFD400]
                    hover:bg-[#FFD400]
                    hover:text-black
                  "
                >
                  Get In Touch
                  <span>→</span>
                </Link>

              </div>

              {/* Bottom statement */}
              <div className="mt-9">
                <p className="text-[7px] font-black uppercase tracking-[0.14em] text-white/70 sm:tracking-[0.16em]">
                  Sports. Community. Experience.
                </p>
              </div>
            </div>
          </div>

          {/* =================================================
              RIGHT VIDEO
          ================================================== */}
          <div className="relative min-w-0 overflow-hidden bg-[#101010] min-h-[360px] sm:min-h-[420px] lg:min-h-[570px]">

            {/* Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,212,0,0.10),transparent_42%),linear-gradient(135deg,#151515,#050505)]" />

            {/* Video container */}
            <div className="relative z-10 flex h-full min-w-0 items-center justify-center px-5 py-8 sm:px-8 lg:px-10 lg:py-12">

              <div className="relative w-full max-w-full min-w-0 overflow-hidden border border-white/10 bg-black shadow-2xl">

                <div className="aspect-video w-full max-w-full">
                  <iframe
                    className="h-full w-full"
                    src="https://www.youtube.com/embed/MtnPatHirRQ"
                    title="We are HyveSports PH"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>

              </div>
            </div>

            {/* Video label */}
            <div className="absolute bottom-6 right-5 z-20 text-right sm:right-7">
              <p className="text-[8px] font-black uppercase tracking-[0.15em] text-[#FFD400]">
                HYVESPORTS
              </p>

              <p className="mt-1 text-[7px] font-bold uppercase tracking-[0.12em] text-white/40">
                Sports. Community. Experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHO WE ARE
      ====================================================== */}
      <section className="relative w-full max-w-full overflow-hidden bg-white px-6 py-12 sm:px-10 lg:px-12 lg:py-16">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-100px] top-[40px] h-[400px] w-[180px] rotate-[18deg] bg-black/[0.025]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1200px] min-w-0 items-center gap-8 lg:grid-cols-2 lg:gap-14">

          {/* Image */}
          <div className="group relative min-w-0 overflow-hidden bg-black">

            <img
              src="/images/hyve1.1.jpg"
              alt="HyveSports"
              className="h-[300px] w-full max-w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[380px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 z-10">
              <p className="text-[8px] font-black uppercase tracking-[0.15em] text-[#FFD400]">
                HYVESPORTS
              </p>

              <p className="mt-1 text-[8px] font-black uppercase text-white">
                WHO WE ARE
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="min-w-0">

            <div className="mb-4">
              <p className="text-[9px] font-black uppercase tracking-[0.15em] text-black">
                Who We Are
              </p>
            </div>

            <h2 className="w-full max-w-full text-[36px] font-black uppercase leading-[0.88] tracking-[-0.04em] sm:text-[48px]">
              Built On
              <br />
              <span className="text-[#FFD400]">Sport..</span>
            </h2>

            <div className="mt-7 border-l-2 border-black pl-5">

              <p className="text-[13px] font-medium leading-7 text-black">
                HyveSports is a sports company creating and delivering experiences that bring people, communities, and brands together.
              </p>

              <p className="mt-4 text-[13px] font-medium leading-7 text-black">
                From event production and mass-participation sporting events to emerging sports development, HyveSports builds platforms and experiences that move sport forward across the Philippines and Asia.
              </p>

            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          OUR MISSION
      ====================================================== */}
      <section className="relative w-full max-w-full overflow-hidden bg-[#f1f1ef] px-6 py-12 sm:px-10 lg:px-12 lg:py-16">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[-80px] top-[100px] h-[400px] w-[160px] -rotate-[18deg] bg-black/[0.035]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1200px] min-w-0 items-center gap-8 lg:grid-cols-2 lg:gap-14">

          {/* Content */}
          <div className="order-2 min-w-0 lg:order-1">

            <div className="mb-4">
              <p className="text-[9px] font-black uppercase tracking-[0.15em] text-black">
                Our Mission
              </p>
            </div>

            <h2 className="w-full max-w-full text-[36px] font-black uppercase leading-[0.88] tracking-[-0.04em] sm:text-[48px]">
              Inspiring
              <br />
              <span className="text-[#FFD400]">Through Sport.</span>
            </h2>

            <div className="mt-7 border-l-2 border-black pl-5">

              <p className="text-[13px] font-medium leading-7 text-black">
                HyveSports inspires individuals, communities, and nations through sport. We create experiences that bring people together and make sport more accessible, engaging, and meaningful.

              </p>

              <p className="mt-4 text-[13px] font-medium leading-7 text-black">
               By pushing boundaries and embracing new ideas, HyveSports continues to create opportunities that support the growth and development of sport.

              </p>

            </div>
          </div>

          {/* Image */}
          <div className="group relative order-1 min-w-0 overflow-hidden bg-black lg:order-2">

            <img
              src="/images/hyve1.2.jpg"
              alt="HyveSports mission"
              className="h-[300px] w-full max-w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[380px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 z-10">
              <p className="text-[8px] font-black uppercase tracking-[0.15em] text-[#FFD400]">
                OUR MISSION
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CAPABILITIES HEADER
      ====================================================== */}
      <section className="w-full max-w-full overflow-hidden bg-black px-6 py-10 text-white sm:px-10 lg:px-12 lg:py-12">

        <div className="mx-auto w-full max-w-[1200px] min-w-0">

          <div className="flex min-w-0 items-end justify-between gap-6">

            <div className="min-w-0">

              <div className="mb-3">
                <p className="text-[9px] font-black uppercase tracking-[0.15em] text-white">
                  What We Do
                </p>
              </div>

              <h2 className="w-full max-w-full text-[34px] font-black uppercase leading-[0.88] tracking-[-0.04em] sm:text-[48px]">
                Our
                <br />
                <span className="text-[#FFD400]">Expertise.</span>
              </h2>

            </div>

            <p className="hidden max-w-[380px] text-right text-[10px] font-medium leading-5 text-white/60 md:block">
              From event production and mass participation to emerging sports development, HyveSports brings together the expertise, creativity, and execution to build sporting experiences that move people.

            </p>
            

          </div>
        </div>
      </section>

      {/* =====================================================
          EVENT PRODUCTION & MANAGEMENT
      ====================================================== */}
      <section className="relative w-full max-w-full overflow-hidden bg-white px-6 py-12 sm:px-10 lg:px-12 lg:py-16">

        <div className="mx-auto grid w-full max-w-[1200px] min-w-0 items-center gap-8 lg:grid-cols-2 lg:gap-14">

          {/* Image - LEFT */}
          <div className="group relative min-w-0 overflow-hidden bg-black">

            <img
              src="/images/hyve11.jpg"
              alt="Event Production and Management"
              className="h-[300px] w-full max-w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[390px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 z-10">
             
                
              
            </div>
          </div>

          {/* Text - RIGHT */}
          <div className="min-w-0">

            <div className="mb-4">
              <p className="text-[9px] font-black uppercase tracking-[0.15em] text-black">
                Event Production &amp; Management
              </p>
            </div>

            <h3 className="w-full max-w-full text-[30px] font-black uppercase leading-[0.88] tracking-[-0.035em] sm:text-[42px]">
              Bringing
              <br />
              <span className="text-[#FFD400]">Ideas To Life.</span>
            </h3>

            <p className="mt-6 text-[13px] font-medium leading-7 text-black">
              From concept and venue selection to logistics, marketing, sponsorship, and on-ground execution, HyveSports manages the details that bring sporting experiences to life.

            </p>

            <p className="mt-4 text-[13px] font-medium leading-7 text-black">
             PLAN. PRODUCE. DELIVER.

            </p>

          </div>
        </div>
      </section>

      {/* =====================================================
          MASS PARTICIPATION SPORTING EVENTS
      ====================================================== */}
      <section className="relative w-full max-w-full overflow-hidden bg-[#f1f1ef] px-6 py-12 sm:px-10 lg:px-12 lg:py-16">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-100px] top-[80px] h-[450px] w-[180px] rotate-[18deg] bg-black/[0.03]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1200px] min-w-0 items-center gap-8 lg:grid-cols-2 lg:gap-14">

          {/* Text - LEFT */}
          <div className="order-2 min-w-0 lg:order-1">

            <div className="mb-4">
              <p className="text-[9px] font-black uppercase tracking-[0.15em] text-black">
                Mass Participation Sporting Events
              </p>
            </div>

            <h3 className="w-full max-w-full text-[30px] font-black uppercase leading-[0.88] tracking-[-0.035em] sm:text-[42px]">
              Bringing
              <br />
              <span className="text-[#FFD400]">People Together.</span>
            </h3>

            <p className="mt-6 text-[13px] font-medium leading-7 text-black">
              HyveSports creates large-scale sporting events that bring people of all backgrounds together through movement, competition, and shared experiences.
            </p>

            <p className="mt-4 text-[13px] font-medium leading-7 text-black">
            From running and triathlon to cycling and obstacle sports, we create experiences that encourage active lifestyles and build communities.

            </p>

            <p className="mt-4 text-[13px] font-bold leading-7 text-black">
           MOVE. COMPETE. CONNECT.


            </p>
          </div>

          {/* Image - RIGHT */}
          <div className="group relative order-1 min-w-0 overflow-hidden bg-black lg:order-2">

            <img
              src="/images/hyve111.jpg"
              alt="Mass participation sporting events"
              className="h-[300px] w-full max-w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[390px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <div className="absolute bottom-5 right-5 z-10">
             
            </div>

          </div>
        </div>
      </section>

      {/* =====================================================
          EMERGING SPORTS DEVELOPMENT
      ====================================================== */}
      <section className="relative w-full max-w-full overflow-hidden bg-white px-6 py-12 sm:px-10 lg:px-12 lg:py-16">

        <div className="mx-auto grid w-full max-w-[1200px] min-w-0 items-center gap-8 lg:grid-cols-2 lg:gap-14">

          {/* Images - LEFT */}
          <div className="relative grid min-w-0 grid-cols-2 gap-3">

            

            <div className="group relative mt-10 min-w-0 overflow-hidden bg-black sm:mt-14">

              <img
                src="/images/hyve33.jpg"
                alt="Emerging sports development"
                className="h-[300px] w-full max-w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[390px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 z-10">
                <span className="text-[8px] font-black text-[#FFD400]">
                  
                </span>
              </div>

            </div>
          </div>

          {/* Text - RIGHT */}
          <div className="min-w-0">

            <div className="mb-4">
              <p className="text-[9px] font-black uppercase tracking-[0.15em] text-black">
                Emerging Sports Development
              </p>
            </div>

            <h3 className="w-full max-w-full text-[30px] font-black uppercase leading-[0.88] tracking-[-0.035em] sm:text-[42px]">
              Growing The
              <br />
              <span className="text-[#FFD400]">Sports Landscape.</span>
            </h3>

            <p className="mt-6 text-[13px] font-medium leading-7 text-black">
             HyveSports creates opportunities for emerging sports to grow through competition, community, and development.

            </p>

            <p className="mt-4 text-[13px] font-medium leading-7 text-black">
              We work with athletes, organizations, governing bodies, and sponsors to build platforms that bring emerging sports to more people.

            </p>

            <div className="mt-7 grid grid-cols-2 gap-px bg-black/10">

              <div className="bg-black p-4">
                <p className="text-[8px] font-black uppercase tracking-[0.1em] text-[#FFD400]">
                  COMPETITION
                </p>

                <p className="mt-2 text-[9px] leading-4 text-white/70">
                   Platforms for emerging sports to compete and grow
                </p>
              </div>

              <div className="bg-[#FFD400] p-4">
                <p className="text-[8px] font-black uppercase tracking-[0.1em] text-black">
                  DEVELOPMENT
                </p>

                <p className="mt-2 text-[9px] leading-4 text-black/70">
                   Supporting athletes, organizations, and communities.

                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          BOTTOM CTA
      ====================================================== */}
      <section className="w-full max-w-full overflow-hidden bg-[#FFD400] px-6 py-8 sm:px-10 lg:px-12">

        <div className="mx-auto flex w-full max-w-[1200px] min-w-0 flex-col justify-between gap-5 md:flex-row md:items-center">

          <div className="min-w-0">
            <p className="text-[8px] font-black uppercase tracking-[0.16em] text-black">
              Let&apos;s Create Something
            </p>

            <h2 className="mt-1 w-full max-w-full text-[24px] font-black uppercase leading-none tracking-[-0.03em] sm:text-[32px]">
              Unforgettable Together.
            </h2>
          </div>

          <Link
            href="/partner-with-us"
            className="inline-flex w-fit max-w-full shrink-0 items-center gap-3 bg-black px-6 py-4 text-[9px] font-black uppercase text-white transition-all hover:bg-white hover:text-black"
          >
            Partner With Us
            <span className="text-[#FFD400]">→</span>
          </Link>

        </div>
      </section>
    </main>
  );
}