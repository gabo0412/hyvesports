"use client";

import Header from "@/components/Header";

export default function PartnerWithUsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />

      <section className="relative flex min-h-[calc(100vh-84px)] items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/images/PartnerB.png"
            alt="HyveSports event"
            className="h-full w-full object-cover object-center"
          />

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/65" />

          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/55 to-black/75" />
        </div>

        {/* Gold halftone - top right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[4%] top-[8%] h-[150px] w-[190px] opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(circle, #FFD400 1.4px, transparent 1.4px)",
            backgroundSize: "12px 12px",
          }}
        />

        {/* Gold halftone - bottom left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[7%] left-[3%] h-[140px] w-[190px] opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(circle, #FFD400 1.4px, transparent 1.4px)",
            backgroundSize: "12px 12px",
          }}
        />

        {/* Gold halftone - bottom right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[4%] right-[4%] h-[110px] w-[160px] opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle, #FFD400 1.2px, transparent 1.2px)",
            backgroundSize: "11px 11px",
          }}
        />

        {/* Contact Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1100px] flex-col items-center px-6 py-16 text-center sm:px-10 lg:px-12">

          {/* Title */}
          <h1 className="text-[42px] font-black uppercase leading-none tracking-[-0.04em] sm:text-[52px] md:text-[60px] lg:text-[68px]">
            CONTACT US
          </h1>

          {/* Company */}
          <div className="mt-10">
            <h2 className="text-[20px] font-black uppercase sm:text-[23px]">
              HYVESPORTS PH
            </h2>

            <p className="mt-2 text-[18px] font-medium leading-7 sm:text-[22px] sm:leading-8">
              Mckinley Hill, Taguig City, Metro Manila, Philippines
            </p>
          </div>

          {/* Email */}
          <div className="mt-8">
            <h2 className="text-[20px] font-black uppercase sm:text-[23px]">
              For Client Inquiries &amp; Sponsorships
            </h2>

            <a
              href="mailto:info@hyvesport.com"
              className="mt-1 inline-block text-[18px] font-medium underline decoration-white decoration-2 underline-offset-4 transition-colors hover:text-[#FFD400] hover:decoration-[#FFD400] sm:text-[22px]"
            >
              info@hyvesport.com
            </a>
          </div>

          {/* Weekdays */}
          <div className="mt-8">
            <h2 className="text-[20px] font-black uppercase sm:text-[23px]">
              Mon - Fri
            </h2>

            <p className="mt-1 text-[18px] font-medium sm:text-[22px]">
              9:00am - 5:00pm
            </p>
          </div>

          {/* Weekend */}
          <div className="mt-7">
            <h2 className="text-[20px] font-black uppercase sm:text-[23px]">
              Sat - Sun
            </h2>

            <p className="mt-1 text-[18px] font-medium sm:text-[22px]">
              Closed
            </p>
          </div>

        </div>
      </section>
    </main>
  );
}