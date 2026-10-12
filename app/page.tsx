
"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type TouchEvent,
} from "react";

import Header from "@/components/Header";
import { upcomingEvents, type EventItem } from "./data/event";

/* =========================================================
   SETTINGS
========================================================= */

const SECTION_NAMES = [
  "Home",
  "Upcoming Events",
  "Our Mission",
  "Our Partners",
];

const SECTION_COUNT = SECTION_NAMES.length;
const TRANSITION_MS = 950;

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

type PartnerTierProps = {
  title: string;
  logos: string[];
  mode: "single" | "ticker";
  duration: number;
};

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
];

/* =========================================================
   HELPERS
========================================================= */

function calculateTimeLeft(targetDate: string): TimeLeft {
  const difference = new Date(targetDate).getTime() - Date.now();

  if (!Number.isFinite(difference) || difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function groupEvents(events: EventItem[], size: number): EventItem[][] {
  const groups: EventItem[][] = [];

  for (let index = 0; index < events.length; index += size) {
    groups.push(events.slice(index, index + size));
  }

  return groups;
}

function partnerImagePath(filename: string) {
  return `/images/partners/${encodeURIComponent(filename)}`;
}

/* =========================================================
   HOMEPAGE
========================================================= */

export default function HomePage() {
  const [activeSection, setActiveSection] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeSectionRef = useRef(0);
  const scrollLockedRef = useRef(false);
  const unlockTimerRef = useRef<number | null>(null);

  const [desktopPage, setDesktopPage] = useState(0);
  const [tabletPage, setTabletPage] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const desktopPages = groupEvents(upcomingEvents, 4);
  const tabletPages = groupEvents(upcomingEvents, 2);

  /* =======================================================
     RESPONSIVE SETTINGS
  ======================================================= */

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateSettings = () => {
      setIsDesktop(desktopQuery.matches);
      setReducedMotion(motionQuery.matches);
    };

    const frame = window.requestAnimationFrame(updateSettings);

    desktopQuery.addEventListener("change", updateSettings);
    motionQuery.addEventListener("change", updateSettings);

    return () => {
      window.cancelAnimationFrame(frame);
      desktopQuery.removeEventListener("change", updateSettings);
      motionQuery.removeEventListener("change", updateSettings);
    };
  }, []);

  /* =======================================================
     DESKTOP PAGE LOCK
  ======================================================= */

  useEffect(() => {
    if (!isDesktop) return;

    const html = document.documentElement;
    const body = document.body;

    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    return () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, [isDesktop]);

  /* =======================================================
     SECTION NAVIGATION
  ======================================================= */

  const goToSection = useCallback(
    (requestedIndex: number) => {
      if (scrollLockedRef.current) return;

      const next = Math.max(
        0,
        Math.min(SECTION_COUNT - 1, requestedIndex)
      );

      if (next === activeSectionRef.current) return;

      scrollLockedRef.current = true;
      activeSectionRef.current = next;
      setActiveSection(next);

      if (unlockTimerRef.current !== null) {
        window.clearTimeout(unlockTimerRef.current);
      }

      unlockTimerRef.current = window.setTimeout(() => {
        scrollLockedRef.current = false;
        unlockTimerRef.current = null;
      }, reducedMotion ? 100 : TRANSITION_MS + 100);
    },
    [reducedMotion]
  );

  /* =======================================================
     MOUSE AND KEYBOARD SCROLL
  ======================================================= */

  useEffect(() => {
    if (!isDesktop) return;

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;

      const target = event.target;

      if (target instanceof Element) {
        const scrollable = target.closest(
          "[data-slide-scrollable]"
        ) as HTMLElement | null;

        if (scrollable) {
          const canScrollUp = scrollable.scrollTop > 1;

          const canScrollDown =
            scrollable.scrollTop + scrollable.clientHeight <
            scrollable.scrollHeight - 1;

          if (
            (event.deltaY < 0 && canScrollUp) ||
            (event.deltaY > 0 && canScrollDown)
          ) {
            return;
          }
        }
      }

      event.preventDefault();

      if (Math.abs(event.deltaY) < 8) return;

      const direction = event.deltaY > 0 ? 1 : -1;

      goToSection(activeSectionRef.current + direction);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target;

      if (target instanceof HTMLElement) {
        if (
          target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
        ) {
          return;
        }
      }

      let next: number | null = null;

      if (
        event.key === "ArrowDown" ||
        event.key === "PageDown" ||
        (event.code === "Space" && !event.shiftKey)
      ) {
        next = activeSectionRef.current + 1;
      }

      if (
        event.key === "ArrowUp" ||
        event.key === "PageUp" ||
        (event.code === "Space" && event.shiftKey)
      ) {
        next = activeSectionRef.current - 1;
      }

      if (event.key === "Home") {
        next = 0;
      }

      if (event.key === "End") {
        next = SECTION_COUNT - 1;
      }

      if (next !== null) {
        event.preventDefault();
        goToSection(next);
      }
    };

    window.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [goToSection, isDesktop]);

  useEffect(() => {
    return () => {
      if (unlockTimerRef.current !== null) {
        window.clearTimeout(unlockTimerRef.current);
      }
    };
  }, []);

  /* =======================================================
     MOBILE EVENT SWIPE
  ======================================================= */

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0].clientX;
    touchStartY.current = event.touches[0].clientY;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (
      touchStartX.current === null ||
      touchStartY.current === null
    ) {
      return;
    }

    const deltaX =
      event.changedTouches[0].clientX - touchStartX.current;

    const deltaY =
      event.changedTouches[0].clientY - touchStartY.current;

    if (
      Math.abs(deltaX) > 50 &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      const direction = deltaX < 0 ? 1 : -1;

      setMobileIndex((current) =>
        Math.max(
          0,
          Math.min(upcomingEvents.length - 1, current + direction)
        )
      );
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-white pt-[68px] text-black lg:h-[100dvh] lg:overflow-hidden">
      {/* HEADER */}

      <div className="fixed inset-x-0 top-0 z-[100] h-[68px]">
        <Header />
      </div>

      {/* MAIN SLIDE VIEWPORT */}

      <div className="relative lg:h-[calc(100dvh-68px)] lg:overflow-hidden">
        <div
          className="hyve-cinematic-track"
          style={
            isDesktop
              ? {
                  transform: `translate3d(0, -${activeSection * 25}%, 0)`,
                  transitionDuration: reducedMotion
                    ? "0ms"
                    : `${TRANSITION_MS}ms`,
                }
              : undefined
          }
        >
          {/* =============================================
              SECTION 1 — VIDEO HERO
          ============================================= */}

          <section
            data-active={activeSection === 0}
            className="hyve-cinematic-slide relative flex min-h-[calc(100svh-68px)] flex-col overflow-hidden bg-black lg:min-h-0"
          >
            {/* VIDEO AND IMAGE BACKGROUND */}

            <div className="pointer-events-none absolute inset-0 overflow-hidden bg-black">
              <img
                src="/images/home-hero-running.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover object-[65%_center]"
              />

              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/images/home-hero-running.png"
                aria-hidden="true"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
                className="absolute inset-0 h-full w-full object-cover object-[65%_center]"
              >
                <source
                  src="/videos/hyvesports-hero.mp4"
                  type="video/mp4"
                />
              </video>

              <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/20" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(255,212,0,0.10),transparent_48%)]" />
            </div>

            {/* HERO TEXT */}

            <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-center px-6 pb-10 pt-12 sm:px-10 lg:min-h-0 lg:px-12 lg:py-8 xl:px-16">
              <div className="max-w-[850px]">
                <div className="hyve-reveal hyve-delay-1">
                  <p className="mb-5 text-[10px] font-black uppercase tracking-[0.16em] text-[#FFD400]">
                    A SPORTS COMPANY
                  </p>
                </div>

                <div className="hyve-reveal hyve-delay-2">
                  <h1 className="text-[clamp(37px,5vw,82px)] font-black uppercase leading-[0.9] tracking-[-0.055em] text-white">
                    <span className="block">
                      WE BUILD PREMIUM
                    </span>

                    <span className="block text-[#FFD400]">
                      SPORTING
                    </span>

                    <span className="block text-[#FFD400]">
                      EXPERIENCES.
                    </span>
                  </h1>
                </div>

                <div className="hyve-reveal hyve-delay-3">
                  <p className="mt-7 max-w-[590px] text-[13px] font-medium leading-7 text-white/90 sm:text-[14px]">
                    HyveSports PH creates, manages, and delivers
                    premium sporting experiences—from
                    mass-participation events to emerging sports
                    across the Philippines and Asia.
                  </p>
                </div>

                <div className="hyve-reveal hyve-delay-4 mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/events"
                    className="inline-flex min-h-[48px] items-center justify-center bg-[#FFD400] px-7 py-4 text-[10px] font-black uppercase text-black transition-colors hover:bg-white"
                  >
                    EXPLORE EVENTS
                    <span className="ml-4">→</span>
                  </Link>

                  <Link
                    href="/partner-with-us"
                    className="inline-flex min-h-[48px] items-center justify-center border border-[#FFD400] bg-black/25 px-7 py-4 text-[10px] font-black uppercase text-white backdrop-blur-sm transition-colors hover:bg-[#FFD400] hover:text-black"
                  >
                    PARTNER WITH US
                    <span className="ml-4">→</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* BOTTOM STATISTICS */}

            <div className="relative z-20 w-full border-t border-white/20 bg-black/75 backdrop-blur-md">
              <div className="mx-auto grid w-full max-w-[1600px] grid-cols-3 divide-x divide-white/15 px-3 sm:px-8 lg:px-12 xl:px-16">
                <HeroStat
                  number="16+"
                  label="YEARS EXPERIENCE"
                  delay={1}
                />

                <HeroStat
                  number="300+"
                  label="EVENTS ORGANIZED"
                  delay={2}
                />

                <HeroStat
                  number="500K+"
                  label="PARTICIPANTS"
                  delay={3}
                />
              </div>
            </div>
          </section>

          {/* =============================================
              SECTION 2 — UPCOMING EVENTS
          ============================================= */}

          <section
            data-active={activeSection === 1}
            data-slide-scrollable
            className="hyve-cinematic-slide relative overflow-y-auto bg-white py-10 sm:py-12 lg:flex lg:items-center lg:py-5"
          >
            <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 sm:px-6 lg:px-8">
              {/* HEADING */}

              <div className="hyve-reveal hyve-delay-1 mb-6 flex items-center justify-between lg:mb-5">
                <h2 className="text-[18px] font-black uppercase tracking-[0.03em] text-black">
                  UPCOMING EVENTS
                </h2>

                <Link
                  href="/events"
                  className="hidden text-[10px] font-black uppercase tracking-[0.05em] text-black hover:text-[#FFD400] sm:block"
                >
                  VIEW ALL EVENTS
                  <span className="ml-3 text-[#FFD400]">
                    →
                  </span>
                </Link>
              </div>

              {upcomingEvents.length === 0 ? (
                <div className="border border-black/10 px-6 py-16 text-center text-sm font-black uppercase">
                  NO UPCOMING EVENTS
                </div>
              ) : (
                <>
                  {/* MOBILE CAROUSEL */}

                  <div
                    className="block sm:hidden"
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                  >
                    <div className="touch-pan-y overflow-hidden">
                      <div
                        className="flex transition-transform duration-500 ease-out"
                        style={{
                          transform: `translateX(-${mobileIndex * 100}%)`,
                        }}
                      >
                        {upcomingEvents.map((event) => (
                          <div
                            key={event.id}
                            className="w-full shrink-0"
                          >
                            <EventCard event={event} />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-[10px] font-black text-black/50">
                        {mobileIndex + 1} /{" "}
                        {upcomingEvents.length}
                      </span>

                      <div className="flex gap-2">
                        <CarouselArrow
                          direction="previous"
                          disabled={mobileIndex === 0}
                          onClick={() =>
                            setMobileIndex((current) =>
                              Math.max(0, current - 1)
                            )
                          }
                        />

                        <CarouselArrow
                          direction="next"
                          disabled={
                            mobileIndex >=
                            upcomingEvents.length - 1
                          }
                          onClick={() =>
                            setMobileIndex((current) =>
                              Math.min(
                                upcomingEvents.length - 1,
                                current + 1
                              )
                            )
                          }
                        />
                      </div>
                    </div>
                  </div>

                  {/* TABLET CAROUSEL */}

                  <div className="hidden sm:block lg:hidden">
                    <div className="overflow-hidden">
                      <div
                        className="flex transition-transform duration-500 ease-out"
                        style={{
                          transform: `translateX(-${tabletPage * 100}%)`,
                        }}
                      >
                        {tabletPages.map((page, index) => (
                          <div
                            key={index}
                            className="grid w-full shrink-0 grid-cols-2 gap-4"
                          >
                            {page.map((event) => (
                              <EventCard
                                key={event.id}
                                event={event}
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>

                    <CarouselControls
                      current={tabletPage}
                      total={tabletPages.length}
                      onPrevious={() =>
                        setTabletPage((current) =>
                          Math.max(0, current - 1)
                        )
                      }
                      onNext={() =>
                        setTabletPage((current) =>
                          Math.min(
                            tabletPages.length - 1,
                            current + 1
                          )
                        )
                      }
                    />
                  </div>

                  {/* DESKTOP CAROUSEL */}

                  <div className="hidden lg:block">
                    <div className="overflow-hidden">
                      <div
                        className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{
                          transform: `translateX(-${desktopPage * 100}%)`,
                        }}
                      >
                        {desktopPages.map((page, index) => (
                          <div
                            key={index}
                            className="grid w-full shrink-0 grid-cols-4 gap-4"
                          >
                            {page.map((event) => (
                              <EventCard
                                key={event.id}
                                event={event}
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>

                    {desktopPages.length > 1 && (
                      <CarouselControls
                        current={desktopPage}
                        total={desktopPages.length}
                        onPrevious={() =>
                          setDesktopPage((current) =>
                            Math.max(0, current - 1)
                          )
                        }
                        onNext={() =>
                          setDesktopPage((current) =>
                            Math.min(
                              desktopPages.length - 1,
                              current + 1
                            )
                          )
                        }
                      />
                    )}
                  </div>
                </>
              )}
            </div>
          </section>

          {/* =============================================
              SECTION 3 — MISSION
          ============================================= */}

          <MissionSection active={activeSection === 2} />

          {/* =============================================
              SECTION 4 — PARTNERS
          ============================================= */}

          <PartnersSection active={activeSection === 3} />
        </div>
      </div>

      {/* DESKTOP SECTION DOTS */}

      <nav
        aria-label="Homepage sections"
        className="fixed bottom-7 right-7 z-[80] hidden flex-col gap-3 lg:flex"
      >
        {SECTION_NAMES.map((name, index) => (
          <button
            key={name}
            type="button"
            onClick={() => goToSection(index)}
            aria-label={`Go to ${name}`}
            aria-current={
              activeSection === index ? "step" : undefined
            }
            title={name}
            className={`h-2.5 w-2.5 rounded-full border border-white/40 transition-all duration-300 ${
              activeSection === index
                ? "scale-125 bg-[#FFD400]"
                : "bg-neutral-500 hover:bg-[#FFD400]"
            }`}
          />
        ))}
      </nav>

      {/* =================================================
          GLOBAL ANIMATIONS
      ================================================= */}

      <style jsx global>{`
        .hyve-cinematic-track {
          position: relative;
          width: 100%;
        }

        .hyve-cinematic-slide {
          position: relative;
          width: 100%;
        }

        @media (min-width: 1024px) {
          .hyve-cinematic-track {
            display: flex;
            height: 400%;
            flex-direction: column;
            transition-property: transform;
            transition-timing-function: cubic-bezier(
              0.76,
              0,
              0.24,
              1
            );
            will-change: transform;
          }

          .hyve-cinematic-slide {
            flex: 0 0 25%;
            height: 25%;
            min-height: 0;
          }
        }

        /* =============================================
           BIDIRECTIONAL ENTRANCE ANIMATION
        ============================================= */

        @keyframes hyveRevealUp {
          from {
            opacity: 0;
            transform: translate3d(0, 42px, 0);
          }

          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes hyveRevealLeft {
          from {
            opacity: 0;
            transform: translate3d(-50px, 0, 0);
          }

          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes hyveRevealRight {
          from {
            opacity: 0;
            transform: translate3d(50px, 0, 0);
          }

          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @media (min-width: 1024px) {
          /*
           * IMPORTANT FIX:
           * Inactive sections stay visible.
           * Only the active section receives an entrance animation.
           *
           * This prevents content from instantly disappearing
           * while the outgoing section is still sliding away.
           */

          .hyve-reveal,
          .hyve-stat,
          .hyve-section-reveal,
          .hyve-event-card {
            opacity: 1;
            transform: none;
          }

          [data-active="true"] .hyve-reveal {
            animation: hyveRevealLeft 850ms
              cubic-bezier(0.22, 1, 0.36, 1) both;
          }

          [data-active="true"] .hyve-stat {
            animation: hyveRevealUp 800ms
              cubic-bezier(0.22, 1, 0.36, 1) both;
            animation-delay: var(--stat-delay, 500ms);
          }

          [data-active="true"] .hyve-section-reveal {
            animation: hyveRevealUp 850ms
              cubic-bezier(0.22, 1, 0.36, 1) both;
            animation-delay: var(--reveal-delay, 150ms);
          }

          [data-active="true"] .hyve-reveal-right {
            animation-name: hyveRevealRight;
          }

          [data-active="true"] .hyve-event-card {
            animation: hyveRevealUp 800ms
              cubic-bezier(0.22, 1, 0.36, 1) both;
            animation-delay: 220ms;
          }

          [data-active="true"] .hyve-delay-1 {
            animation-delay: 100ms;
          }

          [data-active="true"] .hyve-delay-2 {
            animation-delay: 220ms;
          }

          [data-active="true"] .hyve-delay-3 {
            animation-delay: 340ms;
          }

          [data-active="true"] .hyve-delay-4 {
            animation-delay: 460ms;
          }
        }

        /* =============================================
           PARTNER TICKER
        ============================================= */

        @keyframes hyvePartnerTicker {
          from {
            transform: translate3d(0, 0, 0);
          }

          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .hyve-partner-ticker {
          display: flex;
          width: max-content;
          flex-wrap: nowrap;
          animation: hyvePartnerTicker
            var(--ticker-duration, 25s)
            linear infinite;
          will-change: transform;
        }

        @keyframes hyvePartnerFade {
          from {
            opacity: 0;
            transform: translateY(12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hyve-presenting-fade {
          animation: hyvePartnerFade 650ms ease-out both;
        }

        /* =============================================
           REDUCED MOTION
        ============================================= */

        @media (prefers-reduced-motion: reduce) {
          .hyve-cinematic-track {
            transition-duration: 0ms !important;
          }

          .hyve-reveal,
          .hyve-stat,
          .hyve-section-reveal,
          .hyve-event-card {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
          }

          .hyve-partner-ticker {
            animation-play-state: paused;
          }
        }
      `}</style>
    </main>
  );
}

/* =========================================================
   HERO STATISTICS
========================================================= */

function HeroStat({
  number,
  label,
  delay,
}: {
  number: string;
  label: string;
  delay: number;
}) {
  const style = {
    "--stat-delay": `${550 + delay * 110}ms`,
  } as CSSProperties;

  return (
    <div
      className="hyve-stat flex min-h-[90px] flex-col items-center justify-center px-2 py-4 text-center sm:min-h-[105px] lg:min-h-[112px]"
      style={style}
    >
      <div className="text-[clamp(24px,3vw,42px)] font-black leading-none tracking-[-0.04em] text-[#FFD400]">
        {number}
      </div>

      <div className="mt-2 text-[8px] font-black uppercase tracking-[0.08em] text-white sm:text-[10px]">
        {label}
      </div>
    </div>
  );
}

/* =========================================================
   MISSION SECTION
========================================================= */

function MissionSection({ active }: { active: boolean }) {
  return (
    <section
      data-active={active}
      data-slide-scrollable
      className="hyve-cinematic-slide relative overflow-y-auto bg-[#f5f5f4] px-5 py-14 sm:px-8 sm:py-16 lg:flex lg:items-center lg:px-12 lg:py-0"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-[1450px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        {/* LEFT CONTENT */}

        <div
          className="hyve-section-reveal"
          style={
            {
              "--reveal-delay": "150ms",
            } as CSSProperties
          }
        >
          <p className="mb-5 text-[10px] font-black uppercase tracking-[0.15em] text-black">
            OUR MISSION
          </p>

          <h2 className="text-[clamp(35px,5vw,72px)] font-black uppercase leading-[0.92] tracking-[-0.045em] text-black">
            INSPIRING
            <span className="block text-[#FFD400]">
              THROUGH SPORT.
            </span>
          </h2>

          <div className="mt-8 max-w-[650px] border-l-2 border-black pl-5 sm:pl-6">
            <p className="text-[13px] font-medium leading-7 text-black sm:text-[14px]">
              HyveSports inspires individuals, communities, and
              nations through sport. We create experiences that
              bring people together and make sport more accessible,
              engaging, and meaningful.
            </p>

            <p className="mt-5 text-[13px] font-medium leading-7 text-black sm:text-[14px]">
              By pushing boundaries and embracing new ideas,
              HyveSports continues to create opportunities that
              support the growth and development of sport.
            </p>
          </div>

          <Link
            href="/about-us"
            className="group mt-9 inline-flex min-h-[48px] items-center justify-center gap-6 bg-black px-7 py-4 text-[10px] font-black uppercase tracking-[0.08em] text-white transition-all duration-300 hover:bg-[#FFD400] hover:text-black"
          >
            DISCOVER MORE ABOUT US

            <span className="text-lg leading-none text-[#FFD400] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-black">
              →
            </span>
          </Link>
        </div>

        {/* RIGHT IMAGE */}

        <div
          className="hyve-section-reveal hyve-reveal-right"
          style={
            {
              "--reveal-delay": "300ms",
            } as CSSProperties
          }
        >
          <div className="group relative aspect-[630/420] w-full overflow-hidden bg-black">
            <img
              src="/images/hyve1.2.jpg"
              alt="HyveSports sporting experiences"
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   PARTNERS SECTION
========================================================= */

function PartnersSection({ active }: { active: boolean }) {
  return (
    <section
      data-active={active}
      data-slide-scrollable
      className="hyve-cinematic-slide relative overflow-y-auto bg-white py-10 sm:py-12 lg:flex lg:items-center lg:py-0"
    >
      <div className="hyve-section-reveal mx-auto w-full max-w-[1600px] px-5 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="mb-2 text-[9px] font-black uppercase tracking-[0.18em] text-[#FFD400]">
            TRUSTED BY
          </p>

          <h2 className="text-[18px] font-black uppercase tracking-[0.03em] text-black sm:text-[22px]">
            OUR PARTNERS
          </h2>
        </div>

        <div className="space-y-5 sm:space-y-6">
          <PartnerTier
            title="PRESENTING PARTNERS"
            logos={presentingPartnerLogos}
            mode="single"
            duration={8}
          />

          <PartnerTier
            title="OFFICIAL PARTNERS"
            logos={officialPartnerLogos}
            mode="ticker"
            duration={18}
          />

          <PartnerTier
            title="SUPPORTING PARTNERS"
            logos={supportingPartnerLogos}
            mode="ticker"
            duration={50}
          />
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-black/10 pt-5">
          <p className="text-[8px] font-black uppercase tracking-[0.14em] text-black/45">
            BUILDING BETTER SPORTING EXPERIENCES TOGETHER
          </p>

          <Link
            href="/partner-with-us"
            className="shrink-0 text-[9px] font-black uppercase text-black transition-colors hover:text-[#FFD400]"
          >
            BECOME A PARTNER

            <span className="ml-2 text-[#FFD400]">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   PARTNER TIER
========================================================= */

function PartnerTier({
  title,
  logos,
  mode,
  duration,
}: PartnerTierProps) {
  const [activeLogoIndex, setActiveLogoIndex] = useState(0);

  useEffect(() => {
    if (mode !== "single" || logos.length <= 1) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveLogoIndex(
        (current) => (current + 1) % logos.length
      );
    }, duration * 1000);

    return () => {
      window.clearInterval(interval);
    };
  }, [mode, duration, logos.length]);

  if (logos.length === 0) {
    return null;
  }

  /* PRESENTING PARTNERS */

  if (mode === "single") {
    const logo = logos[activeLogoIndex];

    const isJCI = logo.toUpperCase().includes("JCI");
    const isGarmin = logo.toUpperCase().includes("GARMIN");

    return (
      <div className="w-full min-w-0">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-[9px] font-black uppercase tracking-[0.16em] text-black">
            {title}
          </h3>

          <span className="text-[8px] font-bold text-black/35">
            {activeLogoIndex + 1} / {logos.length}
          </span>
        </div>

        <div className="relative flex h-[145px] w-full items-center justify-center overflow-hidden border-y border-black/10 sm:h-[160px] lg:h-[165px]">
          <div
            key={logo}
            className="hyve-presenting-fade absolute inset-0 flex items-center justify-center"
          >
            <img
              src={partnerImagePath(logo)}
              alt={logo.replace(/\.[^/.]+$/, "")}
              className={`block h-[120px] w-[85%] max-w-[650px] object-contain sm:h-[135px] lg:h-[145px] ${
                isJCI
                  ? "scale-[1.35]"
                  : isGarmin
                    ? "scale-[1.2]"
                    : "scale-100"
              }`}
            />
          </div>
        </div>
      </div>
    );
  }

  /* OFFICIAL AND SUPPORTING TICKERS */

  const isOfficial = title === "OFFICIAL PARTNERS";

  const tickerStyle = {
    "--ticker-duration": `${duration}s`,
  } as CSSProperties;

  return (
    <div className="w-full min-w-0">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-[9px] font-black uppercase tracking-[0.16em] text-black">
          {title}
        </h3>

        <span className="text-[8px] font-bold text-black/35">
          {logos.length} PARTNERS
        </span>
      </div>

      <div className="relative w-full overflow-hidden border-y border-black/10">
        <div
          className="hyve-partner-ticker"
          style={tickerStyle}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0"
              aria-hidden={copy === 1}
            >
              {logos.map((logo, index) => (
                <div
                  key={`${copy}-${index}-${logo}`}
                  className={
                    isOfficial
                      ? "flex h-[115px] w-[25vw] shrink-0 items-center justify-center px-3 sm:h-[125px] lg:h-[135px]"
                      : "flex h-[90px] w-[25vw] shrink-0 items-center justify-center px-4 sm:h-[105px] lg:h-[110px]"
                  }
                >
                  <img
                    src={partnerImagePath(logo)}
                    alt={
                      copy === 0
                        ? logo.replace(/\.[^/.]+$/, "")
                        : ""
                    }
                    loading="lazy"
                    className={
                      isOfficial
                        ? "block h-[105px] w-[95%] object-contain sm:h-[115px] lg:h-[125px]"
                        : "block max-h-[65px] max-w-[85%] object-contain sm:max-h-[75px] lg:max-h-[85px]"
                    }
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   EVENT CARD
========================================================= */

function EventCard({ event }: { event: EventItem }) {
  return (
    <Link
      href="/events"
      className="hyve-event-card group block h-full overflow-hidden border border-black/10 bg-white transition-colors duration-300 hover:border-[#FFD400] hover:shadow-[0_18px_40px_rgba(0,0,0,0.14)]"
    >
      {/* IMAGE */}

      <div className="relative aspect-[1080/1120] w-full overflow-hidden bg-black">
        <img
          src={event.image}
          alt={event.title}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

        <div className="absolute bottom-4 left-4 right-4 z-10">
          <p className="text-[9px] font-black uppercase tracking-[0.08em] text-[#FFD400]">
            {event.year}
          </p>

          <h3 className="mt-1 text-[17px] font-black uppercase leading-[0.95] text-white">
            {event.title}
          </h3>
        </div>
      </div>

      {/* COUNTDOWN */}

      <div className="bg-black">
        {event.targetDate ? (
          <CountdownTimer targetDate={event.targetDate} />
        ) : (
          <div className="flex min-h-[92px] items-center justify-center px-4">
            <span className="text-center text-[10px] font-black uppercase tracking-[0.12em] text-[#FFD400]">
              EVENT DETAILS COMING SOON
            </span>
          </div>
        )}

        {/* DATE AND LOCATION */}

        <div className="border-t border-white/10 bg-white px-4 py-5">
          <div className="flex gap-3">
            <div className="flex w-[55px] shrink-0 flex-col items-center justify-center border border-black/15 bg-white px-2 py-2">
              <span className="text-[8px] font-black uppercase text-black">
                {event.month}
              </span>

              <span className="text-[22px] font-black leading-none text-black">
                {event.day}
              </span>

              <span className="text-[7px] font-bold text-black/60">
                {event.year}
              </span>
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-center">
              <div className="flex items-center gap-2">
                <CalendarIcon />

                <span className="truncate text-[9px] font-black uppercase tracking-[0.03em] text-black">
                  {event.location}
                </span>
              </div>

              <p className="mt-3 text-[9px] font-black uppercase tracking-[0.05em] text-black">
                {event.distance}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

/* =========================================================
   COUNTDOWN TIMER
========================================================= */

function CountdownTimer({
  targetDate,
}: {
  targetDate: string;
}) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const update = () => {
      setTimeLeft(calculateTimeLeft(targetDate));
    };

    const frame = window.requestAnimationFrame(update);
    const interval = window.setInterval(update, 1000);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(interval);
    };
  }, [targetDate]);

  return (
    <div className="bg-black px-3 py-4">
      <div className="mb-3 text-center">
        <span className="text-[8px] font-black uppercase tracking-[0.18em] text-[#FFD400]">
          EVENT STARTS IN
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <CountdownUnit value={timeLeft.days} label="DAYS" />
        <CountdownUnit value={timeLeft.hours} label="HRS" />
        <CountdownUnit value={timeLeft.minutes} label="MIN" />
        <CountdownUnit value={timeLeft.seconds} label="SEC" />
      </div>
    </div>
  );
}

function CountdownUnit({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="flex min-h-[58px] flex-col items-center justify-center border border-white/20 bg-[#111111]">
      <span className="text-[21px] font-black leading-none text-white">
        {String(value).padStart(2, "0")}
      </span>

      <span className="mt-2 text-[7px] font-black uppercase tracking-[0.08em] text-white/60">
        {label}
      </span>
    </div>
  );
}

/* =========================================================
   CAROUSEL CONTROLS
========================================================= */

function CarouselControls({
  current,
  total,
  onPrevious,
  onNext,
}: {
  current: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
}) {
  return (
    <div className="mt-5 flex items-center justify-between">
      <span className="text-[10px] font-black text-black/50">
        {current + 1} / {total}
      </span>

      <div className="flex gap-2">
        <CarouselArrow
          direction="previous"
          disabled={current === 0}
          onClick={onPrevious}
        />

        <CarouselArrow
          direction="next"
          disabled={current >= total - 1}
          onClick={onNext}
        />
      </div>
    </div>
  );
}

function CarouselArrow({
  direction,
  disabled,
  onClick,
}: {
  direction: "previous" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={
        direction === "previous"
          ? "Previous events"
          : "Next events"
      }
      className={`flex h-11 w-11 items-center justify-center border border-black text-lg font-bold transition-colors ${
        disabled
          ? "cursor-not-allowed bg-white text-black/20"
          : "bg-black text-white hover:bg-[#FFD400] hover:text-black"
      }`}
    >
      {direction === "previous" ? "←" : "→"}
    </button>
  );
}

/* =========================================================
   CALENDAR ICON
========================================================= */

function CalendarIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="3" y="4" width="18" height="17" rx="1" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="8" y1="13" x2="8" y2="13" />
      <line x1="12" y1="13" x2="12" y2="13" />
      <line x1="16" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="8" y2="17" />
      <line x1="12" y1="17" x2="12" y2="17" />
      <line x1="16" y1="17" x2="16" y2="17" />
    </svg>
  );
}
