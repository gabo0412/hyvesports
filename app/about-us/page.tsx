import Link from "next/link";
import Header from "@/components/Header";

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      {/* =====================================================
          HERO / VIDEO
      ====================================================== */}
      <section className="relative overflow-hidden bg-black text-white">
        <div className="relative mx-auto grid w-full max-w-[1600px] lg:grid-cols-2">

          {/* =================================================
              LEFT HERO
          ================================================== */}
          <div className="relative min-h-[560px] overflow-hidden bg-black lg:min-h-[650px]">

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
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />

            {/* Content */}
            <div className="relative z-10 flex h-full flex-col justify-center px-8 py-16 sm:px-12 lg:px-16 xl:px-20">

              {/* Small label */}
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[3px] w-10 bg-[#FFD400]" />

                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-white">
                  About HyveSports
                </p>
              </div>

              {/* Main Heading */}
              <h1 className="max-w-[760px] text-[56px] font-black uppercase leading-[0.82] tracking-[-0.055em] sm:text-[72px] lg:text-[86px] xl:text-[96px]">
                We Are
                <br />
                <span className="text-[#FFD400]">HyveSports.</span>
              </h1>

              {/* Description */}
              <p className="mt-8 max-w-[600px] text-[14px] font-medium leading-7 text-white sm:text-[15px]">
                Creating extraordinary sporting experiences and taking the
                world of sports to the next level.
              </p>

              {/* Buttons */}
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/events"
                  className="inline-flex items-center gap-3 bg-[#FFD400] px-7 py-4 text-[10px] font-black uppercase text-black transition-all duration-300 hover:bg-white"
                >
                  Explore Events
                  <span>→</span>
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 border border-white/50 px-7 py-4 text-[10px] font-black uppercase text-white transition-all duration-300 hover:border-[#FFD400] hover:bg-[#FFD400] hover:text-black"
                >
                  Get In Touch
                  <span>→</span>
                </Link>
              </div>

              {/* Bottom statement */}
              <div className="mt-11 flex items-center gap-3">
                <span className="h-[2px] w-14 bg-[#FFD400]" />

                <p className="text-[8px] font-black uppercase tracking-[0.18em] text-white/70">
                  Sport. Community. Experience.
                </p>
              </div>
            </div>
          </div>

          {/* =================================================
              YELLOW SLANT
          ================================================== */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-30 hidden w-[32px] -translate-x-1/2 bg-[#FFD400] lg:block"
            style={{
              clipPath: "polygon(38% 0%, 100% 0%, 62% 100%, 0% 100%)",
            }}
          />

          {/* =================================================
              RIGHT VIDEO
          ================================================== */}
          <div className="relative min-h-[460px] overflow-hidden bg-[#101010] lg:min-h-[650px]">

            {/* Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,212,0,0.10),transparent_42%),linear-gradient(135deg,#151515,#050505)]" />

            {/* Video container */}
            <div className="relative z-10 flex h-full items-center justify-center px-6 py-10 sm:px-10 lg:px-14 lg:py-14 xl:px-16">

              <div className="relative w-full overflow-hidden border border-white/10 bg-black shadow-2xl">

                <div className="aspect-video w-full">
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
            <div className="absolute bottom-7 right-8 z-20 text-right">
              <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#FFD400]">
                HYVESPORTS
              </p>

              <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.12em] text-white/40">
                Sport. Community. Experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHO WE ARE
      ====================================================== */}
      <section className="relative overflow-hidden bg-white px-6 py-16 sm:px-10 lg:px-14 lg:py-24 xl:px-16">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-120px] top-[40px] h-[500px] w-[220px] rotate-[18deg] bg-black/[0.025]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-center gap-12 lg:grid-cols-2 lg:gap-20 xl:gap-24">

          {/* Image */}
          <div className="group relative overflow-hidden bg-black">

            <div className="absolute left-0 top-0 z-10 h-full w-1 bg-[#FFD400]" />

            <img
              src="/images/hyve1.1.jpg"
              alt="HyveSports"
              className="h-[360px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[480px] lg:h-[540px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 z-10">
              <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#FFD400]">
                HYVESPORTS
              </p>

              <p className="mt-1 text-[9px] font-black uppercase text-white">
                WHO WE ARE
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="max-w-[680px]">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#FFD400]" />

              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-black">
                Who We Are
              </p>
            </div>

            <h2 className="text-[46px] font-black uppercase leading-[0.84] tracking-[-0.05em] sm:text-[58px] lg:text-[64px] xl:text-[70px]">
              Built On
              <br />
              <span className="text-[#FFD400]">Passion.</span>
            </h2>

            <div className="mt-9 border-l-2 border-[#FFD400] pl-6">

              <p className="text-[15px] font-medium leading-8 text-black">
                HyveSports is a passionate and innovative company dedicated to
                creating extraordinary sporting events and taking the world of
                sports to the next level.
              </p>

              <p className="mt-5 text-[15px] font-medium leading-8 text-black">
                With our expertise as Race Organizer, organizing mass
                participation sporting events and our commitment to promoting
                emerging sports, we have established ourselves as a leading
                force in the Philippines and throughout Asia.
              </p>

            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          OUR MISSION
      ====================================================== */}
      <section className="relative overflow-hidden bg-[#f1f1ef] px-6 py-16 sm:px-10 lg:px-14 lg:py-24 xl:px-16">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[-100px] top-[100px] h-[500px] w-[200px] -rotate-[18deg] bg-black/[0.035]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-center gap-12 lg:grid-cols-2 lg:gap-20 xl:gap-24">

          {/* Content */}
          <div className="order-2 max-w-[680px] lg:order-1">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#FFD400]" />

              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-black">
                Our Mission
              </p>
            </div>

            <h2 className="text-[46px] font-black uppercase leading-[0.84] tracking-[-0.05em] sm:text-[58px] lg:text-[64px] xl:text-[70px]">
              Inspiring
              <br />
              <span className="text-[#FFD400]">Through Sport.</span>
            </h2>

            <div className="mt-9 border-l-2 border-black pl-6">

              <p className="text-[15px] font-medium leading-8 text-black">
                At HyveSports, our mission is to inspire individuals,
                communities, and nations through the power of sports. We
                strive to create unforgettable experiences for participants,
                spectators, and partners alike.
              </p>

              <p className="mt-5 text-[15px] font-medium leading-8 text-black">
                By pushing boundaries and embracing creativity, we aim to
                elevate the sporting landscape, driving growth and development
                in the industry.
              </p>

            </div>
          </div>

          {/* Image */}
          <div className="group relative order-1 overflow-hidden bg-black lg:order-2">

            <div className="absolute right-0 top-0 z-10 h-full w-1 bg-[#FFD400]" />

            <img
              src="/images/hyve1.2.jpg"
              alt="HyveSports mission"
              className="h-[360px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[480px] lg:h-[540px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 z-10">
              <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#FFD400]">
                OUR MISSION
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CAPABILITIES HEADER
      ====================================================== */}
      <section className="bg-black px-6 py-14 text-white sm:px-10 lg:px-14 lg:py-16 xl:px-16">

        <div className="mx-auto w-full max-w-[1440px]">

          <div className="flex items-end justify-between gap-8">

            <div>

              <div className="mb-4 flex items-center gap-3">
                <span className="h-[3px] w-10 bg-[#FFD400]" />

                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-white">
                  What We Do
                </p>
              </div>

              <h2 className="text-[44px] font-black uppercase leading-[0.84] tracking-[-0.05em] sm:text-[58px] lg:text-[64px]">
                Our
                <br />
                <span className="text-[#FFD400]">Expertise.</span>
              </h2>

            </div>

            <p className="hidden max-w-[480px] text-right text-[11px] font-medium leading-6 text-white/60 md:block">
              From large-scale sporting events to the development of emerging
              sports, HyveSports brings together expertise, creativity, and
              execution.
            </p>

          </div>
        </div>
      </section>

      {/* =====================================================
          EVENT PRODUCTION & MANAGEMENT
      ====================================================== */}
      <section className="relative overflow-hidden bg-white px-6 py-16 sm:px-10 lg:px-14 lg:py-24 xl:px-16">

        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 lg:grid-cols-2 lg:gap-20 xl:gap-24">

          {/* Image - LEFT */}
          <div className="group relative overflow-hidden bg-black">

            <div className="absolute left-0 top-0 z-10 h-full w-1 bg-[#FFD400]" />

            <img
              src="/images/hyve1.jpg"
              alt="Event Production and Management"
              className="h-[360px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[480px] lg:h-[540px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 z-10">
              <span className="bg-[#FFD400] px-4 py-3 text-[8px] font-black uppercase text-black">
                01
              </span>
            </div>
          </div>

          {/* Text - RIGHT */}
          <div className="max-w-[680px]">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#FFD400]" />

              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-black">
                Event Production & Management
              </p>
            </div>

            <h3 className="text-[40px] font-black uppercase leading-[0.86] tracking-[-0.045em] sm:text-[52px] lg:text-[58px]">
              Bringing
              <br />
              <span className="text-[#FFD400]">Ideas To Life.</span>
            </h3>

            <p className="mt-8 text-[15px] font-medium leading-8 text-black">
              Event Production and Management: Our expertise extends beyond the
              sporting domain. HyveSports boasts a team of skilled professionals
              experienced in event production and management.
            </p>

            <p className="mt-5 text-[15px] font-medium leading-8 text-black">
              From venue selection and logistics planning to marketing and
              sponsorship acquisition, we ensure every aspect of an event is
              meticulously handled, guaranteeing a seamless and successful
              experience.
            </p>

          </div>
        </div>
      </section>

      {/* =====================================================
          MASS PARTICIPATION SPORTING EVENTS
      ====================================================== */}
      <section className="relative overflow-hidden bg-[#f1f1ef] px-6 py-16 sm:px-10 lg:px-14 lg:py-24 xl:px-16">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-120px] top-[80px] h-[520px] w-[220px] rotate-[18deg] bg-black/[0.03]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-center gap-12 lg:grid-cols-2 lg:gap-20 xl:gap-24">

          {/* Text - LEFT */}
          <div className="order-2 max-w-[680px] lg:order-1">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#FFD400]" />

              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-black">
                Mass Participation Sporting Events
              </p>
            </div>

            <h3 className="text-[40px] font-black uppercase leading-[0.86] tracking-[-0.045em] sm:text-[52px] lg:text-[58px]">
              Bringing
              <br />
              <span className="text-[#FFD400]">People Together.</span>
            </h3>

            <p className="mt-8 text-[15px] font-medium leading-8 text-black">
              Mass Participation Sporting Events: We specialize in organizing
              large-scale sporting events that engage and unite people from
              diverse backgrounds.
            </p>

            <p className="mt-5 text-[15px] font-medium leading-8 text-black">
              From marathons and triathlons to cycling races and obstacle
              courses, we excel in conceptualizing, planning, and executing
              events that encourage active lifestyles and foster a sense of
              camaraderie.
            </p>

          </div>

          {/* Image - RIGHT */}
          <div className="group relative order-1 overflow-hidden bg-black lg:order-2">

            <div className="absolute right-0 top-0 z-10 h-full w-1 bg-[#FFD400]" />

            <img
              src="/images/hyve1.jpg"
              alt="Mass participation sporting events"
              className="h-[360px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[480px] lg:h-[540px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <div className="absolute bottom-6 right-6 z-10">
              <span className="bg-[#FFD400] px-4 py-3 text-[8px] font-black uppercase text-black">
                02
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================================
          EMERGING SPORTS DEVELOPMENT
      ====================================================== */}
      <section className="relative overflow-hidden bg-white px-6 py-16 sm:px-10 lg:px-14 lg:py-24 xl:px-16">

        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 lg:grid-cols-2 lg:gap-20 xl:gap-24">

          {/* Images - LEFT */}
          <div className="relative grid grid-cols-2 gap-4">

            <div className="group relative overflow-hidden bg-black">

              <div className="absolute left-0 top-0 z-10 h-full w-1 bg-[#FFD400]" />

              <img
                src="/images/hyve2.jpg"
                alt="Emerging sports development"
                className="h-[330px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[480px] lg:h-[540px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 z-10">
                <span className="text-[9px] font-black text-[#FFD400]">
                  03A
                </span>
              </div>

            </div>

            <div className="group relative mt-12 overflow-hidden bg-black sm:mt-16">

              <div className="absolute right-0 top-0 z-10 h-full w-1 bg-[#FFD400]" />

              <img
                src="/images/hyve3.jpg"
                alt="Emerging sports development"
                className="h-[330px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[480px] lg:h-[540px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 z-10">
                <span className="text-[9px] font-black text-[#FFD400]">
                  03B
                </span>
              </div>

            </div>
          </div>

          {/* Text - RIGHT */}
          <div className="max-w-[680px]">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#FFD400]" />

              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-black">
                Emerging Sports Development
              </p>
            </div>

            <h3 className="text-[40px] font-black uppercase leading-[0.86] tracking-[-0.045em] sm:text-[52px] lg:text-[58px]">
              Growing The
              <br />
              <span className="text-[#FFD400]">Sports Landscape.</span>
            </h3>

            <p className="mt-8 text-[15px] font-medium leading-8 text-black">
              Emerging Sports Development: Hyve Sports is at the forefront of
              promoting emerging sports in the Philippines and across Asia. We
              recognize the potential of these up-and-coming disciplines and
              work closely with athletes, governing bodies, and sponsors to
              introduce and nurture these sports.
            </p>

            <p className="mt-5 text-[15px] font-medium leading-8 text-black">
              By providing platforms for competition, training programs, and
              infrastructure development, we help these sports thrive and gain
              recognition.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-px bg-black/10">

              <div className="bg-black p-5 sm:p-6">
                <p className="text-[9px] font-black uppercase tracking-[0.1em] text-[#FFD400]">
                  COMPETITION
                </p>

                <p className="mt-3 text-[10px] leading-5 text-white/70">
                  Creating platforms where emerging sports can compete and
                  grow.
                </p>
              </div>

              <div className="bg-[#FFD400] p-5 sm:p-6">
                <p className="text-[9px] font-black uppercase tracking-[0.1em] text-black">
                  DEVELOPMENT
                </p>

                <p className="mt-3 text-[10px] leading-5 text-black/70">
                  Supporting athletes, organizations, and the wider sporting
                  community.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          BOTTOM CTA
      ====================================================== */}
      <section className="bg-[#FFD400] px-6 py-10 sm:px-10 lg:px-14 lg:py-12 xl:px-16">

        <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-6 md:flex-row md:items-center">

          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.17em] text-black">
              Let&apos;s Create Something
            </p>

            <h2 className="mt-2 text-[32px] font-black uppercase leading-none tracking-[-0.04em] sm:text-[40px] lg:text-[46px]">
              Unforgettable Together.
            </h2>
          </div>

          <Link
            href="/partner-with-us"
            className="inline-flex w-fit items-center gap-3 bg-black px-7 py-5 text-[10px] font-black uppercase text-white transition-all hover:bg-white hover:text-black"
          >
            Partner With Us
            <span className="text-[#FFD400]">→</span>
          </Link>

        </div>
      </section>
    </main>
  );
}