
"use client";

import Header from "@/components/Header";

/* =========================================================
   CONTACT EMAIL
========================================================= */

const CONTACT_EMAIL = "sponsorships@hyvesport.com";

function contactLink(subject: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

/* =========================================================
   SPONSORSHIP PACKAGES
========================================================= */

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
    icon: "♛",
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
    icon: "◆",
  },
];

/* =========================================================
   PARTNER LOGOS
========================================================= */

const presentingPartnerLogos = [
  "GARMIN.png",
  "Yakult.png",
  "JCI.png",
];

const officialPartnerLogos = [
  "ACER.png",
  "Herbalife - Colored.png",
  "Legarde.png",
  "Sports Central inc.png",
  "IMODIUM.png",
  "LISTERINE.png",
];

const supportingPartnerLogos = [
  "Under Armour.png",
  "WILKINS.png",
  "VELORIAN.png",
  "TMR.png",
  "TRONIX.png",
  "TITAN PH.png",
  "THE PINK INC.png",
  "STARBALM.png",
  "SIP PLUS.png",
  "RUDY PROJECT.png",
  "ROTARY.png",
  "REV.png",
  "QUAKER.png",
  "PLANET SPORTS.png",
  "PICKLEBALL PH.png",
  "PHILSTAR.png",
  "OGAWA.png",
  "NUTRIFIZZ.png",
  "MIZUNO.png",
  "MET PARK.png",
  "MET LIVE.png",
  "LINDT.png",
  "LANSON.png",
  "LANGSDOM.png",
  "HYDRO AID.png",
  "Goodday Friz.png",
  "FNG.png",
  "FITBAR.png",
  "FEDERAL LAND.png",
  "EVER ORGANICS.png",
  "DOOH.png",
  "CARMAN'S.png",
  "AVOLUTION.png",
  "Greencross.png",
  "Zonrox.png",
];

/* =========================================================
   PARTNER LOGO COMPONENT
========================================================= */

type PartnerLogoSectionProps = {
  title: string;
  logos: string[];
  size: "presenting" | "large" | "medium";
};

function PartnerLogoSection({
  title,
  logos,
  size,
}: PartnerLogoSectionProps) {
  const gridColumns =
    size === "presenting"
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : size === "large"
        ? "grid-cols-2 sm:grid-cols-3"
        : "grid-cols-2 sm:grid-cols-4 lg:grid-cols-6";

  const cardHeight =
    size === "presenting"
      ? "h-[170px] sm:h-[195px] lg:h-[210px]"
      : size === "large"
        ? "h-[125px] sm:h-[145px] lg:h-[165px]"
        : "h-[100px] sm:h-[115px] lg:h-[130px]";

  const imageHeight =
    size === "presenting"
      ? "max-h-[135px] lg:max-h-[155px] max-w-[85%]"
      : size === "large"
        ? "max-h-[95px] lg:max-h-[115px] max-w-[85%]"
        : "max-h-[65px] lg:max-h-[85px] max-w-[80%]";

  return (
    <div className="mb-12 last:mb-0">
      <div className="mb-7 text-center">
        <h3 className="text-xl font-black uppercase tracking-[-0.025em] text-black sm:text-2xl">
          {title}
        </h3>

        <div className="mx-auto mt-3 h-[3px] w-16 bg-[#FFD400]" />
      </div>

      <div className={`grid gap-4 ${gridColumns}`}>
        {logos.map((logo) => (
          <div
            key={logo}
            className={`
              group
              flex
              items-center
              justify-center
              overflow-hidden
              rounded-md
              border
              border-black/10
              bg-white
              p-4
              shadow-[0_5px_20px_rgba(0,0,0,0.035)]
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-[#FFD400]
              hover:shadow-[0_12px_28px_rgba(0,0,0,0.09)]
              ${cardHeight}
            `}
          >
            <img
              src={`/images/partners/${encodeURIComponent(logo)}`}
              alt={`${logo.replace(/\.[^.]+$/, "")} logo`}
              loading="lazy"
              className={`
                h-auto
                w-auto
                object-contain
                transition-transform
                duration-300
                group-hover:scale-105
                ${imageHeight}
              `}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function PartnerWithUsPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-black text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-[8%] top-[-25%] h-[170%] w-[90px] -skew-x-[25deg] bg-[#FFD400]/10" />

          <div className="absolute right-0 top-0 h-full w-[42%] bg-[radial-gradient(circle_at_45%_45%,rgba(255,212,0,0.16),transparent_34%),linear-gradient(135deg,#191919,#050505)]" />

          <div className="absolute bottom-[-120px] left-[42%] h-[260px] w-[120px] -rotate-[22deg] bg-[#FFD400]/10" />
        </div>

        <div className="relative mx-auto grid min-h-[350px] max-w-[1440px] lg:grid-cols-2">
          {/* HERO COPY */}

          <div className="relative z-10 flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-12 xl:px-16">
            <div className="mb-4">
              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-white">
                HyveSports
              </p>
            </div>

            <h1 className="max-w-[650px] text-5xl font-black uppercase leading-[0.86] tracking-[-0.05em] sm:text-6xl lg:text-[68px]">
              Partner
              <br />
              <span className="text-[#FFD400]">
                With Us.
              </span>
            </h1>

            <p className="mt-6 max-w-[500px] text-sm leading-6 text-white">
              Build sporting experiences with a team that
              brings together strategy, production,
              marketing, and execution.
            </p>
          </div>

          {/* HERO VISUAL */}

          <div className="relative hidden min-h-[350px] overflow-hidden lg:block">
            <img
              src="/images/brand/partner-with-us.png"
              alt="HyveSports partnership and sporting experience"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/10" />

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

      {/* =====================================================
          WAYS TO PARTNER
      ===================================================== */}

      <section className="bg-white px-5 py-10 sm:px-8 lg:px-10 lg:py-12">
        <div className="mx-auto max-w-[1200px]">
          {/* SECTION HEADING */}

          <div className="mb-7 text-center">
            <p className="text-[11px] font-black uppercase tracking-[0.13em] text-black">
              Ways To Partner With HyveSports
            </p>

            <div className="mx-auto mt-4 h-px w-20 bg-black/10" />
          </div>

          {/* TWO FEATURE CARDS */}

          <div className="grid gap-5 md:grid-cols-2">
            {/* SPONSORS & BRANDS */}

            <div className="group relative flex min-h-[175px] overflow-hidden rounded-md bg-black shadow-[0_12px_30px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)]">
              <div className="relative z-10 flex w-full flex-col justify-center p-6 sm:p-7">
                <div className="flex items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-white text-3xl leading-none text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-3">
                    🤝
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-xl font-black uppercase leading-none text-white">
                      For Sponsors & Brands
                    </h3>

                    <p className="mt-2 max-w-[390px] text-xs leading-5 text-white">
                      Connect your brand with sporting
                      experiences and communities that move
                      people.
                    </p>

                    <a
                      href={contactLink(
                        "HyveSports Sponsorship Opportunities"
                      )}
                      className="mt-4 inline-flex items-center gap-4 bg-white px-4 py-3 text-[9px] font-black uppercase text-black transition-all duration-300 hover:bg-[#FFD400]"
                    >
                      View Sponsorship Opportunities

                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* EVENT ORGANIZERS */}

            <div className="group relative flex min-h-[175px] overflow-hidden rounded-md bg-black shadow-[0_12px_30px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)]">
              <div className="relative z-10 flex w-full flex-col justify-center p-6 sm:p-7">
                <div className="flex items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md border border-white transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:-rotate-3">
                    <img
                      src="/images/about/hyvee.png"
                      alt="HyveSports"
                      className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-xl font-black uppercase leading-none text-white">
                      For Event Organizers
                    </h3>

                    <p className="mt-2 max-w-[390px] text-xs leading-5 text-white">
                      Bring your next sporting event to life
                      with HyveSports&apos; production and event
                      management expertise.
                    </p>

                    <a
                      href={contactLink(
                        "HyveSports Event Management Inquiry"
                      )}
                      className="mt-4 inline-flex items-center gap-4 bg-white px-4 py-3 text-[9px] font-black uppercase text-black transition-all duration-300 hover:bg-[#FFD400]"
                    >
                      Explore Our Services

                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              SPONSORSHIP PACKAGES
          ================================================= */}

          <div className="relative mt-12">
            <div className="flex items-center justify-center">
              <h2 className="text-2xl font-black uppercase leading-none">
                Sponsorship Packages
              </h2>
            </div>

            <p className="mt-2 text-center text-xs text-black">
              Tailored packages to help your brand stand out.
            </p>
          </div>

          {/* PACKAGE CARDS */}

          <div className="mt-6 grid items-stretch gap-4 md:grid-cols-3">
            {sponsorshipPackages.map((packageItem) => (
              <div
                key={packageItem.level}
                className="group relative flex h-[330px] flex-col overflow-hidden rounded-md border border-black/10 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FFD400] hover:shadow-[0_16px_35px_rgba(0,0,0,0.09)]"
              >
                <div className="grid min-h-0 flex-1 grid-cols-[64px_1fr]">
                  {/* LEVEL */}

                  <div className="flex flex-col items-center justify-start border-r border-black/10 px-2 pt-6">
                    <span className="text-3xl font-black leading-none text-[#FFD400] transition-transform duration-300 group-hover:scale-110">
                      {packageItem.icon}
                    </span>

                    <p className="mt-3 text-[10px] font-black uppercase">
                      {packageItem.level}
                    </p>
                  </div>

                  {/* DETAILS */}

                  <div className="flex min-h-0 flex-col p-5">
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

                    <a
                      href={contactLink(
                        `HyveSports ${packageItem.level} Partnership Proposal`
                      )}
                      className="mt-auto flex h-[38px] w-full shrink-0 items-center justify-center gap-3 bg-black px-4 text-[9px] font-black uppercase text-white transition-all duration-300 hover:bg-[#FFD400] hover:text-black"
                    >
                      Get Proposal

                      <span className="text-[#FFD400]">
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* =================================================
              CUSTOM PACKAGE CTA
          ================================================= */}

          <div className="relative mt-6 overflow-hidden border border-black/10 bg-white px-5 py-5 text-center shadow-[0_8px_25px_rgba(0,0,0,0.04)]">
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <p className="text-[10px] text-black">
                Need a custom package? Let&apos;s create
                something that perfectly fits your goals.
              </p>

              <a
                href={contactLink(
                  "HyveSports Custom Partnership Inquiry"
                )}
                className="border border-[#FFD400] px-6 py-2 text-[9px] font-black uppercase text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFD400]"
              >
                Contact Our Team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          PARTNER LOGO SHOWCASE
          STATIC GRID — NO CAROUSEL
      ===================================================== */}

      <section className="border-t border-black/10 bg-[#f5f5f3] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-[1200px]">
          {/* MAIN HEADING */}

          <div className="mb-12 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-black/60">
              BUILDING STRONGER SPORTING COMMUNITIES
            </p>

            <h2 className="mt-3 text-3xl font-black uppercase tracking-[-0.04em] text-black sm:text-4xl">
              OUR{" "}
              <span className="text-[#D4AF00]">
                PARTNERS
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-[620px] text-sm leading-6 text-black/75">
              Together with our partners, we create
              meaningful sporting experiences and bring
              communities closer through sport.
            </p>
          </div>

          {/* TIER 1 — PRESENTING PARTNERS */}

          <PartnerLogoSection
            title="PRESENTING PARTNERS"
            logos={presentingPartnerLogos}
            size="presenting"
          />

          {/* TIER 2 — OFFICIAL PARTNERS */}

          <PartnerLogoSection
            title="OFFICIAL PARTNERS"
            logos={officialPartnerLogos}
            size="large"
          />

          {/* TIER 3 — SUPPORTING PARTNERS */}

          <PartnerLogoSection
            title="SUPPORTING PARTNERS"
            logos={supportingPartnerLogos}
            size="medium"
          />
        </div>
      </section>
    </main>
  );
}
