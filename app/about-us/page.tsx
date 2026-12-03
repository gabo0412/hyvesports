
"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import Header from "@/components/Header";

/* =========================================================
   CONFIGURATION
========================================================= */

const SLIDE_DURATION = 850;

const SECTIONS = [
  "About HyveSports",
  "Who We Are",
  "Our Mission",
  "Our Expertise",
  "Event Production",
  "Mass Participation",
  "Emerging Sports",
  "Partner With Us",
];

const SERVICES = [
  {
    number: "01",
    title: "EVENT PRODUCTION",
    subtitle: "PLAN. PRODUCE. DELIVER.",
    image: "/images/about/hyve11.jpg",
    description:
      "From concept to execution, we bring premium sporting events to life.",
  },
  {
    number: "02",
    title: "MASS PARTICIPATION",
    subtitle: "MOVE. COMPETE. CONNECT.",
    image: "/images/about/hyve111.jpg",
    description:
      "Creating memorable experiences that unite athletes and communities.",
  },
  {
    number: "03",
    title: "EMERGING SPORTS",
    subtitle: "DISCOVER. DEVELOP. GROW.",
    image: "/images/about/hyve33.JPG",
    description:
      "Building opportunities and platforms for the next generation of sport.",
  },
];

/* =========================================================
   TYPES
========================================================= */

type ContentSectionProps = {
  eyebrow: string;
  heading: string;
  highlight: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  reverse?: boolean;
  gray?: boolean;
  statement?: string;
  children?: ReactNode;
};

/* =========================================================
   IMAGE PANEL
========================================================= */

function ImagePanel({
  src,
  alt,
  label,
}: {
  src: string;
  alt: string;
  label: string;
}) {
  return (
    <div className="group relative aspect-[1.5] w-full overflow-hidden bg-black">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      <div className="absolute bottom-5 left-5">
        <p className="text-[9px] font-black tracking-[0.15em] text-[#FFD400]">
          HYVESPORTS
        </p>

        <p className="mt-1 text-[9px] font-black uppercase text-white">
          {label}
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   REUSABLE CONTENT SECTION
========================================================= */

function ContentSection({
  eyebrow,
  heading,
  highlight,
  image,
  imageAlt,
  paragraphs,
  reverse = false,
  gray = false,
  statement,
  children,
}: ContentSectionProps) {
  return (
    <section
      data-about-slide
      className={`about-slide flex w-full items-center overflow-y-auto overscroll-contain px-6 py-14 sm:px-10 lg:px-12 lg:py-8 ${
        gray ? "bg-[#f1f1ef]" : "bg-white"
      }`}
    >
      <div className="mx-auto grid w-full max-w-[1450px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className={reverse ? "lg:order-2" : ""}>
          <ImagePanel
            src={image}
            alt={imageAlt}
            label={eyebrow}
          />
        </div>

        <div className={reverse ? "lg:order-1" : ""}>
          <p className="mb-4 text-[10px] font-black uppercase tracking-[0.16em] text-black">
            {eyebrow}
          </p>

          <h2 className="text-[clamp(34px,4vw,62px)] font-black uppercase leading-[0.92] tracking-[-0.045em] text-black">
            {heading}

            <span className="mt-1 block text-[#FFD400]">
              {highlight}
            </span>
          </h2>

          <div className="mt-7 border-l-2 border-black pl-5">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`text-[13px] font-medium leading-7 text-black sm:text-[14px] ${
                  index > 0 ? "mt-4" : ""
                }`}
              >
                {paragraph}
              </p>
            ))}

            {statement && (
              <p className="mt-5 text-[12px] font-black uppercase tracking-[0.1em] text-black">
                {statement}
              </p>
            )}
          </div>

          {children}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   ABOUT US PAGE
========================================================= */

export default function AboutUsPage() {
  const [activeSection, setActiveSection] = useState(0);

  const activeRef = useRef(0);
  const lockedRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  /* =======================================================
     SECTION NAVIGATION
  ======================================================= */

  const goToSection = useCallback((index: number) => {
    const next = Math.max(
      0,
      Math.min(SECTIONS.length - 1, index)
    );

    if (next === activeRef.current || lockedRef.current) {
      return;
    }

    lockedRef.current = true;
    activeRef.current = next;
    setActiveSection(next);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    timerRef.current = setTimeout(() => {
      lockedRef.current = false;
    }, reducedMotion ? 100 : SLIDE_DURATION + 100);
  }, []);

  /* =======================================================
     DESKTOP SCROLL CONTROLS
  ======================================================= */

  useEffect(() => {
    const desktop = window.matchMedia(
      "(min-width: 1024px)"
    );

    const html = document.documentElement;
    const body = document.body;

    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;

    const updateOverflow = () => {
      html.style.overflow = desktop.matches
        ? "hidden"
        : previousHtmlOverflow;

      body.style.overflow = desktop.matches
        ? "hidden"
        : previousBodyOverflow;
    };

    updateOverflow();

    desktop.addEventListener("change", updateOverflow);

    const onWheel = (event: WheelEvent) => {
      if (!desktop.matches || event.ctrlKey) {
        return;
      }

      if (Math.abs(event.deltaY) < 8) {
        return;
      }

      const direction = event.deltaY > 0 ? 1 : -1;
      const target = event.target;

      if (target instanceof Element) {
        const slide = target.closest<HTMLElement>(
          "[data-about-slide]"
        );

        if (slide) {
          const maxScroll =
            slide.scrollHeight - slide.clientHeight;

          const canScroll =
            direction > 0
              ? slide.scrollTop < maxScroll - 2
              : slide.scrollTop > 2;

          if (canScroll) {
            return;
          }
        }
      }

      event.preventDefault();

      goToSection(activeRef.current + direction);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!desktop.matches) {
        return;
      }

      const target = event.target;

      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(
            target.tagName
          ))
      ) {
        return;
      }

      let next: number | null = null;

      if (
        event.key === "ArrowDown" ||
        event.key === "PageDown" ||
        (event.code === "Space" && !event.shiftKey)
      ) {
        next = activeRef.current + 1;
      }

      if (
        event.key === "ArrowUp" ||
        event.key === "PageUp" ||
        (event.code === "Space" && event.shiftKey)
      ) {
        next = activeRef.current - 1;
      }

      if (event.key === "Home") {
        next = 0;
      }

      if (event.key === "End") {
        next = SECTIONS.length - 1;
      }

      if (next !== null) {
        event.preventDefault();
        goToSection(next);
      }
    };

    window.addEventListener("wheel", onWheel, {
      passive: false,
    });

    window.addEventListener("keydown", onKeyDown);

    return () => {
      desktop.removeEventListener(
        "change",
        updateOverflow
      );

      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);

      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, [goToSection]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  /* =======================================================
     SLIDE TRANSFORM
  ======================================================= */

  const trackStyle = {
    "--about-offset": `-${
      activeSection * (100 / SECTIONS.length)
    }%`,
  } as CSSProperties;

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-white text-black lg:h-[100dvh] lg:overflow-hidden">
      {/* HEADER */}

      <div className="relative z-[100]">
        <Header />
      </div>

      {/* SLIDE VIEWPORT */}

      <div className="relative w-full lg:h-[calc(100dvh-68px)] lg:overflow-hidden">
        <div
          className="about-track"
          style={trackStyle}
        >
          {/* =================================================
              01 — FULL-WIDTH HERO
          ================================================= */}

          <section
            data-about-slide
            data-active={activeSection === 0}
            className="about-slide relative isolate flex w-full items-center overflow-hidden bg-black text-white"
          >
            {/* FULL BACKGROUND IMAGE */}

            <div className="pointer-events-none absolute inset-0 -z-10">
              <img
                src="/images/about/hyvesports-about-us-banner.png"
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/45" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25" />
            </div>

            {/* HERO CONTENT */}

            <div className="relative z-10 mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[1fr_0.95fr] lg:gap-12 lg:px-14 lg:py-10 xl:gap-16 xl:px-16">
              {/* LEFT TEXT */}

              <div className="about-hero-content relative">
                <p className="mb-5 text-[10px] font-black uppercase tracking-[0.16em] text-white">
                  ABOUT HYVESPORTS
                </p>

                <h1 className="text-[clamp(42px,5vw,82px)] font-black uppercase leading-[0.9] tracking-[-0.05em]">
                  <span className="block">
                    WE ARE
                  </span>

                  <span className="block text-[#FFD400]">
                    HYVESPORTS.
                  </span>
                </h1>

                <p className="mt-7 max-w-[570px] text-[13px] font-medium leading-7 text-white/90 sm:text-[14px]">
                  Creating, managing, and delivering premium
                  sporting experiences that bring people,
                  communities, and brands together.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/events"
                    className="inline-flex min-h-[48px] items-center gap-5 bg-[#FFD400] px-7 py-4 text-[10px] font-black text-black transition-colors hover:bg-white"
                  >
                    EXPLORE EVENTS
                    <span>→</span>
                  </Link>

                  <Link
                    href="/contact"
                    className="inline-flex min-h-[48px] items-center gap-5 border border-white/50 bg-black/25 px-7 py-4 text-[10px] font-black text-white backdrop-blur-sm transition-colors hover:bg-[#FFD400] hover:text-black"
                  >
                    GET IN TOUCH
                    <span>→</span>
                  </Link>
                </div>

                <p className="mt-10 text-[8px] font-black tracking-[0.16em] text-white/70">
                  SPORTS. COMMUNITY. EXPERIENCE.
                </p>
              </div>

              {/* FLOATING YOUTUBE VIDEO */}

              <div className="about-hero-video relative w-full">
                <div className="relative border border-[#FFD400]/40 bg-black/60 p-1.5 shadow-[0_24px_80px_rgba(0,0,0,0.6)] backdrop-blur-sm">
                  <div className="aspect-video overflow-hidden bg-black">
                    <iframe
                      className="h-full w-full"
                      src="https://www.youtube.com/embed/MtnPatHirRQ"
                      title="We are HyveSports PH"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-end gap-3">
                  <span className="h-px w-10 bg-[#FFD400]" />

                  <p className="text-[9px] font-black uppercase tracking-[0.15em] text-[#FFD400]">
                    HYVESPORTS
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* =================================================
              02 — WHO WE ARE
          ================================================= */}

          <ContentSection
            eyebrow="WHO WE ARE"
            heading="BUILT ON"
            highlight="SPORT."
            image="/images/about/hyve1.1.jpg"
            imageAlt="HyveSports"
            paragraphs={[
              "HyveSports is a sports company creating and delivering experiences that bring people, communities, and brands together.",
              "From event production and mass-participation sporting events to emerging sports development, HyveSports builds platforms and experiences that move sport forward across the Philippines and Asia.",
            ]}
          />

          {/* =================================================
              03 — OUR MISSION
          ================================================= */}

          <ContentSection
            eyebrow="OUR MISSION"
            heading="INSPIRING"
            highlight="THROUGH SPORT."
            image="/images/about/16 years.png"
            imageAlt="HyveSports mission"
            reverse
            gray
            paragraphs={[
              "HyveSports inspires individuals, communities, and nations through sport. We create experiences that bring people together and make sport more accessible, engaging, and meaningful.",
              "By pushing boundaries and embracing new ideas, HyveSports continues to create opportunities that support the growth and development of sport.",
            ]}
          />

          {/* =================================================
              04 — OUR EXPERTISE
          ================================================= */}

          <section
            data-about-slide
            data-active={activeSection === 3}
            className="about-slide about-expertise relative flex w-full items-center overflow-y-auto overscroll-contain bg-[#080808] px-6 py-10 text-white sm:px-10 lg:px-12 lg:py-6"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-[400px] w-[400px] rounded-full bg-[#FFD400]/[0.055] blur-[110px]" />

            <div className="relative mx-auto w-full max-w-[1450px]">
              <div className="about-expertise-intro mb-7 flex flex-col justify-between gap-5 lg:mb-9 lg:flex-row lg:items-end">
                <div>
                  <p className="mb-3 text-[10px] font-black uppercase tracking-[0.18em] text-[#FFD400]">
                    WHAT WE DO / OUR CAPABILITIES
                  </p>

                  <h2 className="text-[clamp(38px,4.7vw,76px)] font-black uppercase leading-[0.9] tracking-[-0.05em]">
                    OUR{" "}
                    <span className="text-[#FFD400]">
                      EXPERTISE.
                    </span>
                  </h2>
                </div>

                <p className="max-w-[420px] text-[12px] font-medium leading-6 text-white/65 sm:text-[13px]">
                  From event production and mass participation
                  to emerging sports development, HyveSports
                  brings together the expertise, creativity,
                  and execution to build sporting experiences
                  that move people.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3 lg:gap-4">
                {SERVICES.map((service, index) => (
                  <div
                    key={service.number}
                    className="about-service-card group relative h-[220px] overflow-hidden bg-[#181818] sm:h-[260px] lg:h-[clamp(230px,37vh,380px)]"
                    style={
                      {
                        "--card-delay": `${
                          150 + index * 120
                        }ms`,
                      } as CSSProperties
                    }
                  >
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/20 transition-colors duration-500 group-hover:bg-black/30" />

                    <div className="absolute left-5 top-5 flex items-center gap-3">
                      <span className="text-[11px] font-black text-[#FFD400]">
                        {service.number}
                      </span>

                      <span className="h-px w-10 bg-[#FFD400]" />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
                      <p className="mb-3 text-[9px] font-black tracking-[0.12em] text-[#FFD400]">
                        {service.subtitle}
                      </p>

                      <h3 className="max-w-[300px] text-[clamp(21px,2.2vw,36px)] font-black uppercase leading-[0.95] tracking-[-0.035em] text-white">
                        {service.title}
                      </h3>

                      <p className="mt-3 max-w-[330px] text-[11px] leading-5 text-white/75">
                        {service.description}
                      </p>
                    </div>

                    <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#FFD400] transition-all duration-700 group-hover:w-full" />
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
                <p className="text-[9px] font-black uppercase tracking-[0.14em] text-white/45">
                  THREE CORE CAPABILITIES. ONE HYVESPORTS.
                </p>

                <p className="text-[9px] font-black uppercase tracking-[0.12em] text-[#FFD400]">
                  SCROLL TO EXPLORE ↓
                </p>
              </div>
            </div>
          </section>

          {/* =================================================
              05 — EVENT PRODUCTION
          ================================================= */}

          <ContentSection
            eyebrow="EVENT PRODUCTION & MANAGEMENT"
            heading="BRINGING"
            highlight="IDEAS TO LIFE."
            image="/images/about/hyve11.jpg"
            imageAlt="Event Production and Management"
            paragraphs={[
              "From concept and venue selection to logistics, marketing, sponsorship, and on-ground execution, HyveSports manages the details that bring sporting experiences to life.",
            ]}
            statement="PLAN. PRODUCE. DELIVER."
          />

          {/* =================================================
              06 — MASS PARTICIPATION
          ================================================= */}

          <ContentSection
            eyebrow="MASS PARTICIPATION SPORTING EVENTS"
            heading="BRINGING"
            highlight="PEOPLE TOGETHER."
            image="/images/about/hyve111.jpg"
            imageAlt="Mass participation sporting events"
            reverse
            gray
            paragraphs={[
              "HyveSports creates large-scale sporting events that bring people of all backgrounds together through movement, competition, and shared experiences.",
              "From running and triathlon to cycling and obstacle sports, we create experiences that encourage active lifestyles and build communities.",
            ]}
            statement="MOVE. COMPETE. CONNECT."
          />

          {/* =================================================
              07 — EMERGING SPORTS
          ================================================= */}

          <ContentSection
            eyebrow="EMERGING SPORTS DEVELOPMENT"
            heading="GROWING THE"
            highlight="SPORTS LANDSCAPE."
            image="/images/about/hyve33.JPG"
            imageAlt="Emerging sports development"
            paragraphs={[
              "HyveSports creates opportunities for emerging sports to grow through competition, community, and development.",
              "We work with athletes, organizations, governing bodies, and sponsors to build platforms that bring emerging sports to more people.",
            ]}
          >
            <div className="mt-8 grid grid-cols-2 gap-px bg-black/10">
              <div className="bg-black p-5">
                <p className="text-[9px] font-black text-[#FFD400]">
                  COMPETITION
                </p>

                <p className="mt-3 text-[11px] leading-5 text-white/75">
                  Platforms for emerging sports to compete
                  and grow.
                </p>
              </div>

              <div className="bg-[#FFD400] p-5">
                <p className="text-[9px] font-black text-black">
                  DEVELOPMENT
                </p>

                <p className="mt-3 text-[11px] leading-5 text-black/75">
                  Supporting athletes, organizations,
                  and communities.
                </p>
              </div>
            </div>
          </ContentSection>

          {/* =================================================
              08 — PARTNER WITH US
          ================================================= */}

          <section
            data-about-slide
            data-active={activeSection === 7}
            className="about-slide about-closing relative flex w-full items-center overflow-y-auto overscroll-contain bg-black px-6 py-20 text-white sm:px-10 lg:px-12"
          >
            <img
              src="/images/about/hyve111.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-black/70" />

            <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/35" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/30" />

            <div className="pointer-events-none absolute left-0 top-0 h-[5px] w-full bg-[#FFD400]" />

            <div className="relative z-10 mx-auto w-full max-w-[1450px]">
              <div className="about-closing-content max-w-[1050px]">
                <div className="mb-7 flex items-center gap-4">
                  <span className="h-[2px] w-12 bg-[#FFD400]" />

                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#FFD400]">
                    LET&apos;S CREATE SOMETHING
                  </p>
                </div>

                <h2 className="text-[clamp(44px,6.5vw,110px)] font-black uppercase leading-[0.88] tracking-[-0.055em] text-white">
                  UNFORGETTABLE

                  <span className="block text-[#FFD400]">
                    TOGETHER.
                  </span>
                </h2>

                <p className="mt-7 max-w-[620px] text-[13px] font-medium leading-7 text-white/80 sm:text-[15px]">
                  From unforgettable sporting events to
                  meaningful brand partnerships, let&apos;s
                  create experiences that bring people,
                  communities, and brands together.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <Link
                    href="/partner-with-us"
                    className="group inline-flex min-h-[54px] items-center justify-between gap-10 bg-[#FFD400] px-7 py-4 text-[11px] font-black uppercase tracking-[0.06em] text-black transition-all duration-300 hover:bg-white"
                  >
                    PARTNER WITH US

                    <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>

                  <span className="text-[9px] font-black uppercase tracking-[0.16em] text-white/55">
                    HYVESPORTS PHILIPPINES
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 h-[7px] w-full bg-[#FFD400]" />
          </section>
        </div>
      </div>

      {/* =================================================
          DESKTOP NAVIGATION DOTS
      ================================================= */}

      <nav
        aria-label="About Us sections"
        className="fixed right-5 top-1/2 z-[110] hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
      >
        {SECTIONS.map((name, index) => (
          <button
            key={name}
            type="button"
            title={name}
            aria-label={`Go to ${name}`}
            aria-current={
              activeSection === index ? "step" : undefined
            }
            onClick={() => goToSection(index)}
            className={`rounded-full transition-all duration-300 ${
              activeSection === index
                ? "h-7 w-[7px] bg-[#FFD400]"
                : "h-[7px] w-[7px] bg-white/40 ring-1 ring-black/20 hover:bg-[#FFD400]"
            }`}
          />
        ))}
      </nav>

      {/* =================================================
          SECTION COUNTER
      ================================================= */}

      <div className="fixed bottom-6 right-6 z-[110] hidden items-center gap-2 bg-black/85 px-4 py-3 text-white lg:flex">
        <span className="text-[11px] font-black text-[#FFD400]">
          {String(activeSection + 1).padStart(2, "0")}
        </span>

        <span className="text-white/40">/</span>

        <span className="text-[11px] font-black">
          {String(SECTIONS.length).padStart(2, "0")}
        </span>
      </div>

      {/* =================================================
          GLOBAL ANIMATIONS
      ================================================= */}

      <style jsx global>{`
        .about-track {
          position: relative;
          width: 100%;
        }

        .about-slide {
          position: relative;
          width: 100%;
        }

        @media (min-width: 1024px) {
          .about-track {
            display: flex;
            height: ${SECTIONS.length * 100}%;
            flex-direction: column;
            transform: translate3d(
              0,
              var(--about-offset),
              0
            );
            transition: transform ${SLIDE_DURATION}ms
              cubic-bezier(0.76, 0, 0.24, 1);
            will-change: transform;
          }

          .about-slide {
            flex: 0 0 ${100 / SECTIONS.length}%;
            height: ${100 / SECTIONS.length}%;
            min-height: 0;
          }

          /*
           * Keep outgoing content visible while the
           * section transitions out.
           */

          .about-expertise-intro,
          .about-closing-content,
          .about-service-card,
          .about-hero-content,
          .about-hero-video {
            opacity: 1;
            transform: none;
          }

          .about-expertise[data-active="true"]
            .about-expertise-intro,
          .about-closing[data-active="true"]
            .about-closing-content {
            animation: aboutContentEnter 850ms
              cubic-bezier(0.22, 1, 0.36, 1) both;
            animation-delay: 180ms;
          }

          .about-expertise[data-active="true"]
            .about-service-card {
            animation: aboutContentEnter 850ms
              cubic-bezier(0.22, 1, 0.36, 1) both;
            animation-delay: var(--card-delay);
          }

          .about-slide[data-active="true"]
            .about-hero-content {
            animation: aboutHeroFromLeft 850ms
              cubic-bezier(0.22, 1, 0.36, 1) both;
          }

          .about-slide[data-active="true"]
            .about-hero-video {
            animation: aboutHeroFromRight 950ms
              cubic-bezier(0.22, 1, 0.36, 1) 150ms both;
          }
        }

        @keyframes aboutContentEnter {
          from {
            opacity: 0;
            transform: translate3d(0, 45px, 0);
          }

          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes aboutHeroFromLeft {
          from {
            opacity: 0;
            transform: translate3d(-45px, 0, 0);
          }

          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes aboutHeroFromRight {
          from {
            opacity: 0;
            transform: translate3d(45px, 0, 0);
          }

          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @media (max-width: 1023px) {
          .about-track {
            display: block;
            height: auto;
            transform: none !important;
            transition: none !important;
          }

          .about-slide {
            height: auto;
            min-height: 0;
            overflow: visible;
          }

          .about-slide:first-child {
            min-height: calc(100svh - 68px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .about-track {
            transition-duration: 0ms !important;
          }

          .about-expertise-intro,
          .about-closing-content,
          .about-service-card,
          .about-hero-content,
          .about-hero-video {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </main>
  );
}
