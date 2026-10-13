
"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type TouchEvent,
} from "react";

import Header from "@/components/Header";
import {
  getUpcomingEvents,
  type EventItem,
} from "./data/event";

/* =========================================================
   SETTINGS
========================================================= */

const SECTION_NAMES = [
  "Home",
  "Upcoming Events",
  "Our Mission",
  "Our Partners",
];

const TRANSITION_MS = 950;
const EVENT_REFRESH_MS = 30_000;

// Change these values to adjust logo speed.
// Lower number = faster movement.
const OFFICIAL_TICKER_SECONDS = 35;
const SUPPORTING_TICKER_SECONDS = 90;

// Time each presenting partner is displayed.
const PRESENTING_INTERVAL_MS = 3500;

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

function partnerImagePath(filename: string) {
  return `/images/partners/${encodeURIComponent(filename)}`;
}

function calculateTimeLeft(
  targetDate: string
): TimeLeft {
  const target = new Date(targetDate).getTime();
  const difference = target - Date.now();

  if (
    !Number.isFinite(target) ||
    difference <= 0
  ) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    days: Math.floor(
      difference / 86_400_000
    ),
    hours: Math.floor(
      (difference / 3_600_000) % 24
    ),
    minutes: Math.floor(
      (difference / 60_000) % 60
    ),
    seconds: Math.floor(
      (difference / 1000) % 60
    ),
  };
}

function groupEvents(
  events: EventItem[],
  size: number
): EventItem[][] {
  const groups: EventItem[][] = [];

  for (
    let index = 0;
    index < events.length;
    index += size
  ) {
    groups.push(
      events.slice(index, index + size)
    );
  }

  return groups;
}

/* =========================================================
   COUNTDOWN
========================================================= */

function CountdownTimer({
  targetDate,
}: {
  targetDate: string;
}) {
  const [timeLeft, setTimeLeft] =
    useState<TimeLeft>({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });

  useEffect(() => {
    const update = () => {
      setTimeLeft(
        calculateTimeLeft(targetDate)
      );
    };

    const frame =
      window.requestAnimationFrame(update);

    const interval = window.setInterval(
      update,
      1000
    );

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(interval);
    };
  }, [targetDate]);

  return (
    <div className="bg-black px-3 py-3">
      <p className="mb-2 text-center text-[8px] font-black uppercase tracking-[0.16em] text-[#FFD400]">
        EVENT STARTS IN
      </p>

      <div className="grid grid-cols-4 gap-1.5">
        <CountdownUnit
          value={timeLeft.days}
          label="DAYS"
        />
        <CountdownUnit
          value={timeLeft.hours}
          label="HRS"
        />
        <CountdownUnit
          value={timeLeft.minutes}
          label="MIN"
        />
        <CountdownUnit
          value={timeLeft.seconds}
          label="SEC"
        />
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
    <div className="flex min-h-[52px] flex-col items-center justify-center border border-white/20 bg-[#111]">
      <span className="text-[18px] font-black leading-none text-white">
        {String(value).padStart(2, "0")}
      </span>

      <span className="mt-1.5 text-[7px] font-black uppercase text-white/60">
        {label}
      </span>
    </div>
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
      <rect
        x="3"
        y="4"
        width="18"
        height="17"
        rx="1"
      />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="9" x2="21" y2="9" />
    </svg>
  );
}

/* =========================================================
   EVENT CARD
========================================================= */

function EventCard({
  event,
}: {
  event: EventItem;
}) {
  return (
    <Link
      href="/events"
      className="hyve-event-card group block h-full overflow-hidden border border-black/10 bg-white transition-all duration-300 hover:border-[#FFD400] hover:shadow-xl"
    >
      {/* IMAGE */}

      <div className="relative aspect-[1080/1120] w-full overflow-hidden bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={event.image}
          alt={event.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-[9px] font-black text-[#FFD400]">
            {event.year}
          </p>

          <h3 className="mt-1 text-[17px] font-black uppercase leading-[0.95] text-white">
            {event.title}
          </h3>
        </div>
      </div>

      {/* COUNTDOWN */}

      {event.targetDate ? (
        <CountdownTimer
          targetDate={event.targetDate}
        />
      ) : (
        <div className="flex min-h-[80px] items-center justify-center bg-black px-3">
          <span className="text-[9px] font-black uppercase text-[#FFD400]">
            EVENT DETAILS COMING SOON
          </span>
        </div>
      )}

      {/* DATE AND LOCATION */}

      <div className="bg-white px-4 py-4">
        <div className="flex gap-3">
          <div className="flex w-[52px] shrink-0 flex-col items-center justify-center border border-black/15 px-2 py-2">
            <span className="text-[8px] font-black text-black">
              {event.month}
            </span>

            <span className="text-[22px] font-black leading-none text-black">
              {event.day}
            </span>

            <span className="text-[8px] font-black text-black/60">
              {event.year}
            </span>
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-center">
            <div className="flex items-center gap-2">
              <CalendarIcon />

              <span className="truncate text-[9px] font-black uppercase text-black">
                {event.location}
              </span>
            </div>

            <p className="mt-3 line-clamp-1 text-[9px] font-black uppercase text-black">
              {event.distance}
            </p>
          </div>
        </div>
      </div>
    </Link>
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
    <div className="mt-4 flex items-center justify-between">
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
      className={`flex h-10 w-10 items-center justify-center border border-black text-lg font-black transition-colors ${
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
   PARTNER TIER

   SINGLE = Presenting partners
   TICKER = Official / Supporting
========================================================= */

function PartnerTier({
  title,
  logos,
  mode,
  duration,
}: PartnerTierProps) {
  const [activeLogoIndex, setActiveLogoIndex] =
    useState(0);

  useEffect(() => {
    if (mode !== "single" || logos.length <= 1) {
      return;
    }

    const interval = window.setInterval(
      () => {
        setActiveLogoIndex(
          (current) =>
            (current + 1) % logos.length
        );
      },
      PRESENTING_INTERVAL_MS
    );

    return () => {
      window.clearInterval(interval);
    };
  }, [mode, logos.length]);

  if (logos.length === 0) {
    return null;
  }

  if (mode === "single") {
    const logo =
      logos[activeLogoIndex % logos.length];

    const isGarmin =
      logo.toLowerCase().includes("garmin");

    const isJCI =
      logo.toLowerCase().includes("jci");

    return (
      <div className="w-full min-w-0">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-[9px] font-black uppercase tracking-[0.16em] text-black">
            {title}
          </h3>

          <span className="text-[9px] font-black text-black/35">
            {activeLogoIndex + 1} /{" "}
            {logos.length}
          </span>
        </div>

        <div className="relative flex h-[140px] w-full items-center justify-center overflow-hidden border-y border-black/10 sm:h-[155px]">
          <div
            key={logo}
            className="hyve-presenting-fade absolute inset-0 flex items-center justify-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={partnerImagePath(logo)}
              alt={logo.replace(/\.[^/.]+$/, "")}
              className={`block h-[115px] w-[85%] max-w-[650px] object-contain sm:h-[135px] ${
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

  const isOfficial =
    title === "OFFICIAL PARTNERS";

  const tickerStyle = {
    "--ticker-duration": `${duration}s`,
  } as CSSProperties;

  return (
    <div className="w-full min-w-0">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-[9px] font-black uppercase tracking-[0.16em] text-black">
          {title}
        </h3>

        <span className="text-[8px] font-black text-black/35">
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
                  className={`flex w-[25vw] shrink-0 items-center justify-center px-3 ${
                    isOfficial
                      ? "h-[110px] sm:h-[125px]"
                      : "h-[85px] sm:h-[105px]"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={partnerImagePath(logo)}
                    alt={
                      copy === 0
                        ? logo.replace(
                            /\.[^/.]+$/,
                            ""
                          )
                        : ""
                    }
                    loading="lazy"
                    className={
                      isOfficial
                        ? "block h-[100px] w-[95%] object-contain sm:h-[115px]"
                        : "block max-h-[65px] max-w-[85%] object-contain sm:max-h-[85px]"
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
   HOMEPAGE
========================================================= */

export default function HomePage() {
  /* =======================================================
     LIVE EVENT DATE CHECK

     Start with null to prevent hydration mismatch.
     Refresh every 30 seconds.
  ======================================================= */

  const [currentTime, setCurrentTime] =
    useState<number | null>(null);

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(Date.now());
    };

    const initialTimeout =
      window.setTimeout(updateTime, 0);

    const interval = window.setInterval(
      updateTime,
      EVENT_REFRESH_MS
    );

    const onVisible = () => {
      if (!document.hidden) {
        updateTime();
      }
    };

    document.addEventListener(
      "visibilitychange",
      onVisible
    );

    return () => {
      window.clearTimeout(initialTimeout);
      window.clearInterval(interval);

      document.removeEventListener(
        "visibilitychange",
        onVisible
      );
    };
  }, []);

  const upcomingEvents = useMemo(() => {
    if (currentTime === null) {
      return [];
    }

    return getUpcomingEvents(currentTime);
  }, [currentTime]);

  /* =======================================================
     PAGE STATE
  ======================================================= */

  const [activeSection, setActiveSection] =
    useState(0);

  const [isDesktop, setIsDesktop] =
    useState(false);

  const [reducedMotion, setReducedMotion] =
    useState(false);

  const activeSectionRef = useRef(0);
  const scrollLockedRef = useRef(false);

  const unlockTimerRef =
    useRef<number | null>(null);

  const [desktopPage, setDesktopPage] =
    useState(0);

  const [tabletPage, setTabletPage] =
    useState(0);

  const [mobileIndex, setMobileIndex] =
    useState(0);

  const touchStartX =
    useRef<number | null>(null);

  const touchStartY =
    useRef<number | null>(null);

  const desktopPages = useMemo(
    () => groupEvents(upcomingEvents, 4),
    [upcomingEvents]
  );

  const tabletPages = useMemo(
    () => groupEvents(upcomingEvents, 2),
    [upcomingEvents]
  );

  const safeDesktopPage = Math.min(
    desktopPage,
    Math.max(0, desktopPages.length - 1)
  );

  const safeTabletPage = Math.min(
    tabletPage,
    Math.max(0, tabletPages.length - 1)
  );

  const safeMobileIndex = Math.min(
    mobileIndex,
    Math.max(0, upcomingEvents.length - 1)
  );

  /* =======================================================
     RESPONSIVE SETTINGS
  ======================================================= */

  useEffect(() => {
    const desktopQuery = window.matchMedia(
      "(min-width: 1024px)"
    );

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateSettings = () => {
      setIsDesktop(desktopQuery.matches);
      setReducedMotion(motionQuery.matches);
    };

    const frame =
      window.requestAnimationFrame(
        updateSettings
      );

    desktopQuery.addEventListener(
      "change",
      updateSettings
    );

    motionQuery.addEventListener(
      "change",
      updateSettings
    );

    return () => {
      window.cancelAnimationFrame(frame);

      desktopQuery.removeEventListener(
        "change",
        updateSettings
      );

      motionQuery.removeEventListener(
        "change",
        updateSettings
      );
    };
  }, []);

  /* =======================================================
     DESKTOP SCROLL LOCK
  ======================================================= */

  useEffect(() => {
    if (!isDesktop) return;

    const html = document.documentElement;
    const body = document.body;

    const previousHtmlOverflow =
      html.style.overflow;

    const previousBodyOverflow =
      body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    return () => {
      html.style.overflow =
        previousHtmlOverflow;

      body.style.overflow =
        previousBodyOverflow;
    };
  }, [isDesktop]);

  /* =======================================================
     SECTION NAVIGATION
  ======================================================= */

  const goToSection = useCallback(
    (requestedIndex: number) => {
      if (scrollLockedRef.current) {
        return;
      }

      const next = Math.max(
        0,
        Math.min(
          SECTION_NAMES.length - 1,
          requestedIndex
        )
      );

      if (
        next === activeSectionRef.current
      ) {
        return;
      }

      scrollLockedRef.current = true;
      activeSectionRef.current = next;

      setActiveSection(next);

      if (
        unlockTimerRef.current !== null
      ) {
        window.clearTimeout(
          unlockTimerRef.current
        );
      }

      unlockTimerRef.current =
        window.setTimeout(
          () => {
            scrollLockedRef.current = false;
            unlockTimerRef.current = null;
          },
          reducedMotion
            ? 100
            : TRANSITION_MS + 100
        );
    },
    [reducedMotion]
  );

  /* =======================================================
     MOUSE WHEEL / KEYBOARD
  ======================================================= */

  useEffect(() => {
    if (!isDesktop) return;

    const handleWheel = (
      event: WheelEvent
    ) => {
      if (event.ctrlKey) return;

      const target = event.target;

      if (target instanceof Element) {
        const scrollable = target.closest(
          "[data-slide-scrollable]"
        ) as HTMLElement | null;

        if (scrollable) {
          const canScrollUp =
            scrollable.scrollTop > 1;

          const canScrollDown =
            scrollable.scrollTop +
              scrollable.clientHeight <
            scrollable.scrollHeight - 1;

          if (
            (event.deltaY < 0 &&
              canScrollUp) ||
            (event.deltaY > 0 &&
              canScrollDown)
          ) {
            return;
          }
        }
      }

      event.preventDefault();

      if (
        Math.abs(event.deltaY) < 8
      ) {
        return;
      }

      const direction =
        event.deltaY > 0 ? 1 : -1;

      goToSection(
        activeSectionRef.current +
          direction
      );
    };

    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      const target = event.target;

      if (target instanceof HTMLElement) {
        if (
          target.isContentEditable ||
          [
            "INPUT",
            "TEXTAREA",
            "SELECT",
          ].includes(target.tagName)
        ) {
          return;
        }
      }

      let next: number | null = null;

      if (
        event.key === "ArrowDown" ||
        event.key === "PageDown" ||
        (event.code === "Space" &&
          !event.shiftKey)
      ) {
        next =
          activeSectionRef.current + 1;
      }

      if (
        event.key === "ArrowUp" ||
        event.key === "PageUp" ||
        (event.code === "Space" &&
          event.shiftKey)
      ) {
        next =
          activeSectionRef.current - 1;
      }

      if (event.key === "Home") {
        next = 0;
      }

      if (event.key === "End") {
        next =
          SECTION_NAMES.length - 1;
      }

      if (next !== null) {
        event.preventDefault();
        goToSection(next);
      }
    };

    window.addEventListener(
      "wheel",
      handleWheel,
      { passive: false }
    );

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "wheel",
        handleWheel
      );

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [goToSection, isDesktop]);

  useEffect(() => {
    return () => {
      if (
        unlockTimerRef.current !== null
      ) {
        window.clearTimeout(
          unlockTimerRef.current
        );
      }
    };
  }, []);

  /* =======================================================
     MOBILE EVENT SWIPE
  ======================================================= */

  const handleTouchStart = (
    event: TouchEvent<HTMLDivElement>
  ) => {
    touchStartX.current =
      event.touches[0].clientX;

    touchStartY.current =
      event.touches[0].clientY;
  };

  const handleTouchEnd = (
    event: TouchEvent<HTMLDivElement>
  ) => {
    if (
      touchStartX.current === null ||
      touchStartY.current === null
    ) {
      return;
    }

    const deltaX =
      event.changedTouches[0].clientX -
      touchStartX.current;

    const deltaY =
      event.changedTouches[0].clientY -
      touchStartY.current;

    if (
      Math.abs(deltaX) > 50 &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      const direction =
        deltaX < 0 ? 1 : -1;

      setMobileIndex((current) =>
        Math.max(
          0,
          Math.min(
            upcomingEvents.length - 1,
            current + direction
          )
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
    <main className="hyve-home-page min-h-screen w-full overflow-x-hidden bg-white text-black">
      <Header />

      {/* =====================================================
          DESKTOP SLIDE INDICATORS
      ===================================================== */}

      <div className="fixed right-5 top-1/2 z-[60] hidden -translate-y-1/2 flex-col gap-3 lg:flex">
        {SECTION_NAMES.map(
          (name, index) => (
            <button
              key={name}
              type="button"
              aria-label={`Go to ${name}`}
              aria-current={
                activeSection === index
                  ? "step"
                  : undefined
              }
              onClick={() =>
                goToSection(index)
              }
              className={`h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                activeSection === index
                  ? "scale-125 border-[#FFD400] bg-[#FFD400]"
                  : "border-black/40 bg-white/80 hover:bg-[#FFD400]"
              }`}
            />
          )
        )}
      </div>

      {/* =====================================================
          DESKTOP SLIDE STAGE
      ===================================================== */}

      <div className="hyve-home-stage">
        <div
          className="hyve-home-track"
          style={
            {
              "--active-section":
                activeSection,
              "--transition-ms": `${
                reducedMotion
                  ? 0
                  : TRANSITION_MS
              }ms`,
            } as CSSProperties
          }
        >
          {/* =================================================
              SECTION 1 — HERO
          ================================================= */}

          <section className="hyve-home-section hyve-home-hero relative flex min-h-[600px] items-center overflow-hidden bg-black">
            {/* BACKGROUND */}

            <div className="absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/running-banner.png"
                alt="HyveSports"
                className="hyve-hero-image h-full w-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/65 to-black/10" />
            </div>

            {/* HERO CONTENT */}

            <div className="relative z-10 mx-auto flex w-full max-w-[1500px] items-center px-6 py-20 sm:px-10 lg:px-14">
              <div className="max-w-[800px]">
                <p className="hyve-hero-enter text-[11px] font-black uppercase tracking-[0.2em] text-[#FFD400]">
                  WE ARE HYVESPORTS
                </p>

                <h1 className="hyve-hero-enter hyve-hero-delay-1 mt-5 text-[clamp(50px,7vw,112px)] font-black uppercase leading-[0.85] tracking-[-0.055em] text-white">
                  WE MAKE
                  <br />
                  <span className="text-[#FFD400]">
                    SPORTS
                  </span>
                  <br />
                  HAPPEN.
                </h1>

                <p className="hyve-hero-enter hyve-hero-delay-2 mt-7 max-w-[590px] text-[14px] leading-7 text-white sm:text-[16px]">
                  Creating unforgettable
                  sporting experiences,
                  building communities, and
                  inspiring people through
                  the power of sports.
                </p>

                <div className="hyve-hero-enter hyve-hero-delay-3 mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      goToSection(1)
                    }
                    className="inline-flex items-center bg-[#FFD400] px-7 py-4 text-[11px] font-black uppercase text-black transition-colors hover:bg-white"
                  >
                    EXPLORE OUR EVENTS
                    <span className="ml-4">
                      →
                    </span>
                  </button>

                  <Link
                    href="/about-us"
                    className="inline-flex items-center border border-white/60 px-7 py-4 text-[11px] font-black uppercase text-white transition-colors hover:bg-white hover:text-black"
                  >
                    ABOUT US →
                  </Link>
                </div>

                {/* STATS */}

                <div className="hyve-hero-enter hyve-hero-delay-4 mt-10 grid max-w-[560px] grid-cols-3 border-t border-white/30 pt-6">
                  <HeroStat
                    number="16+"
                    label="YEARS"
                  />

                  <HeroStat
                    number="300+"
                    label="EVENTS"
                  />

                  <HeroStat
                    number="500K+"
                    label="PARTICIPANTS"
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                goToSection(1)
              }
              className="absolute bottom-7 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-white lg:flex"
            >
              <span className="text-[9px] font-black uppercase tracking-[0.16em]">
                SCROLL TO EXPLORE
              </span>

              <span className="hyve-scroll-arrow text-xl text-[#FFD400]">
                ↓
              </span>
            </button>
          </section>

          {/* =================================================
              SECTION 2 — UPCOMING EVENTS
          ================================================= */}

          <section className="hyve-home-section flex flex-col justify-center bg-[#f1f1ef] px-5 py-12 sm:px-8 lg:px-12">
            <div className="mx-auto w-full max-w-[1400px]">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-4">
                <div>
                  <p className="mb-2 text-[10px] font-black uppercase tracking-[0.16em] text-black/60">
                    DISCOVER OUR RACES
                  </p>

                  <h2 className="text-[36px] font-black uppercase leading-none tracking-[-0.04em] text-black sm:text-[46px]">
                    UPCOMING{" "}
                    <span className="text-[#D4AF00]">
                      EVENTS
                    </span>
                  </h2>
                </div>

                <Link
                  href="/events"
                  className="text-[10px] font-black uppercase text-black hover:text-[#D4AF00]"
                >
                  VIEW ALL EVENTS →
                </Link>
              </div>

              {upcomingEvents.length > 0 ? (
                <>
                  {/* DESKTOP — FOUR EVENTS */}

                  <div className="hidden lg:block">
                    <div
                      key={`desktop-${safeDesktopPage}`}
                      className="hyve-event-slide"
                    >
                      <div className="grid grid-cols-4 gap-5">
                        {(
                          desktopPages[
                            safeDesktopPage
                          ] ?? []
                        ).map((event) => (
                          <EventCard
                            key={event.id}
                            event={event}
                          />
                        ))}
                      </div>
                    </div>

                    {desktopPages.length > 1 && (
                      <CarouselControls
                        current={safeDesktopPage}
                        total={
                          desktopPages.length
                        }
                        onPrevious={() =>
                          setDesktopPage(
                            Math.max(
                              0,
                              safeDesktopPage - 1
                            )
                          )
                        }
                        onNext={() =>
                          setDesktopPage(
                            Math.min(
                              desktopPages.length -
                                1,
                              safeDesktopPage + 1
                            )
                          )
                        }
                      />
                    )}
                  </div>

                  {/* TABLET — TWO EVENTS */}

                  <div className="hidden sm:block lg:hidden">
                    <div
                      key={`tablet-${safeTabletPage}`}
                      className="hyve-event-slide"
                    >
                      <div className="grid grid-cols-2 gap-5">
                        {(
                          tabletPages[
                            safeTabletPage
                          ] ?? []
                        ).map((event) => (
                          <EventCard
                            key={event.id}
                            event={event}
                          />
                        ))}
                      </div>
                    </div>

                    {tabletPages.length > 1 && (
                      <CarouselControls
                        current={safeTabletPage}
                        total={
                          tabletPages.length
                        }
                        onPrevious={() =>
                          setTabletPage(
                            Math.max(
                              0,
                              safeTabletPage - 1
                            )
                          )
                        }
                        onNext={() =>
                          setTabletPage(
                            Math.min(
                              tabletPages.length -
                                1,
                              safeTabletPage + 1
                            )
                          )
                        }
                      />
                    )}
                  </div>

                  {/* MOBILE — SWIPE */}

                  <div
                    className="sm:hidden"
                    onTouchStart={
                      handleTouchStart
                    }
                    onTouchEnd={
                      handleTouchEnd
                    }
                  >
                    <div
                      key={`mobile-${safeMobileIndex}`}
                      className="hyve-event-slide mx-auto max-w-[350px]"
                    >
                      <EventCard
                        event={
                          upcomingEvents[
                            safeMobileIndex
                          ]
                        }
                      />
                    </div>

                    {upcomingEvents.length >
                      1 && (
                      <>
                        <CarouselControls
                          current={
                            safeMobileIndex
                          }
                          total={
                            upcomingEvents.length
                          }
                          onPrevious={() =>
                            setMobileIndex(
                              Math.max(
                                0,
                                safeMobileIndex - 1
                              )
                            )
                          }
                          onNext={() =>
                            setMobileIndex(
                              Math.min(
                                upcomingEvents.length -
                                  1,
                                safeMobileIndex + 1
                              )
                            )
                          }
                        />

                        <div className="mt-4 flex justify-center gap-2">
                          {upcomingEvents.map(
                            (event, index) => (
                              <button
                                key={event.id}
                                type="button"
                                aria-label={`Go to event ${
                                  index + 1
                                }`}
                                onClick={() =>
                                  setMobileIndex(
                                    index
                                  )
                                }
                                className={`h-2 rounded-full transition-all ${
                                  index ===
                                  safeMobileIndex
                                    ? "w-6 bg-[#FFD400]"
                                    : "w-2 bg-black/20"
                                }`}
                              />
                            )
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </>
              ) : (
                <div className="py-12 text-center text-[14px] text-black/60">
                  {currentTime === null
                    ? "Loading upcoming events..."
                    : "No upcoming events at the moment."}
                </div>
              )}
            </div>
          </section>

          {/* =================================================
              SECTION 3 — MORE FROM HYVESPORTS
          ================================================= */}

          <section className="hyve-home-section flex flex-col justify-center bg-white px-6 py-14 sm:px-10 lg:px-14">
            <div className="mx-auto w-full max-w-[1400px]">
              <div className="mb-8">
                <p className="mb-3 text-[10px] font-black uppercase tracking-[0.18em] text-[#D4AF00]">
                  DISCOVER HYVESPORTS
                </p>

                <h2 className="text-[38px] font-black uppercase leading-none tracking-[-0.04em] text-black sm:text-[52px]">
                  MORE FROM{" "}
                  <span className="text-[#D4AF00]">
                    HYVESPORTS
                  </span>
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-8">
                {/* ABOUT US */}

                <Link
                  href="/about-us"
                  className="hyve-feature-card group relative flex min-h-[260px] flex-col justify-end overflow-hidden bg-black p-7 sm:min-h-[330px] lg:min-h-[min(50vh,430px)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/running-banner.png"
                    alt="About HyveSports"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/10" />

                  <div className="relative z-10">
                    <span className="text-[10px] font-black uppercase tracking-[0.16em] text-[#FFD400]">
                      WHO WE ARE
                    </span>

                    <h3 className="mt-3 text-[30px] font-black uppercase leading-none text-white sm:text-[38px]">
                      ABOUT US
                    </h3>

                    <p className="mt-3 max-w-[420px] text-[13px] leading-6 text-white/90">
                      Learn more about our
                      journey, our passion for
                      sports, and the experiences
                      we create.
                    </p>

                    <span className="mt-5 inline-flex items-center border-b border-[#FFD400] pb-2 text-[11px] font-black uppercase text-white">
                      LEARN MORE
                      <span className="ml-4 text-[#FFD400]">
                        →
                      </span>
                    </span>
                  </div>
                </Link>

                {/* PARTNER WITH US */}

                <Link
                  href="/partner-with-us"
                  className="hyve-feature-card group relative flex min-h-[260px] flex-col justify-end overflow-hidden bg-[#151515] p-7 sm:min-h-[330px] lg:min-h-[min(50vh,430px)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/partner-with-us.png"
                    alt="Partner With HyveSports"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" />

                  <div className="relative z-10">
                    <span className="text-[10px] font-black uppercase tracking-[0.16em] text-[#FFD400]">
                      GROW WITH US
                    </span>

                    <h3 className="mt-3 text-[30px] font-black uppercase leading-none text-white sm:text-[38px]">
                      PARTNER WITH US
                    </h3>

                    <p className="mt-3 max-w-[420px] text-[13px] leading-6 text-white/90">
                      Connect your brand with
                      passionate sporting
                      communities and
                      unforgettable events.
                    </p>

                    <span className="mt-5 inline-flex items-center border-b border-[#FFD400] pb-2 text-[11px] font-black uppercase text-white">
                      LET&apos;S PARTNER
                      <span className="ml-4 text-[#FFD400]">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </section>

          {/* =================================================
              SECTION 4 — PARTNERS
          ================================================= */}

          <section className="hyve-home-section flex flex-col justify-center bg-[#f1f1ef] px-5 py-8 sm:px-8 lg:px-12">
            <div
              data-slide-scrollable
              className="hyve-partners-content mx-auto w-full max-w-[1400px]"
            >
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-black/10 pb-4">
                <div>
                  <p className="mb-2 text-[10px] font-black uppercase tracking-[0.16em] text-black/60">
                    THE BRANDS BEHIND THE
                    EXPERIENCE
                  </p>

                  <h2 className="text-[35px] font-black uppercase leading-none tracking-[-0.04em] text-black sm:text-[46px]">
                    OUR{" "}
                    <span className="text-[#D4AF00]">
                      PARTNERS
                    </span>
                  </h2>
                </div>

                <Link
                  href="/partner-with-us"
                  className="text-[10px] font-black uppercase text-black hover:text-[#D4AF00]"
                >
                  BECOME A PARTNER →
                </Link>
              </div>

              <div className="space-y-5">
                {/* TIER 1 */}

                <PartnerTier
                  title="PRESENTING PARTNERS"
                  logos={
                    presentingPartnerLogos
                  }
                  mode="single"
                  duration={0}
                />

                {/* TIER 2 */}

                <PartnerTier
                  title="OFFICIAL PARTNERS"
                  logos={
                    officialPartnerLogos
                  }
                  mode="ticker"
                  duration={
                    OFFICIAL_TICKER_SECONDS
                  }
                />

                {/* TIER 3 */}

                <PartnerTier
                  title="SUPPORTING PARTNERS"
                  logos={
                    supportingPartnerLogos
                  }
                  mode="ticker"
                  duration={
                    SUPPORTING_TICKER_SECONDS
                  }
                />
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* =====================================================
          STYLES
      ===================================================== */}

      <style jsx global>{`
        .hyve-home-page {
          width: 100%;
          overflow-x: hidden;
        }

        /* =================================================
           DESKTOP FULL-SCREEN SLIDES
        ================================================= */

        @media (min-width: 1024px) {
          .hyve-home-page {
            height: 100dvh;
            overflow: hidden;
          }

          .hyve-home-stage {
            height: calc(100dvh - 68px);
            overflow: hidden;
          }

          .hyve-home-track {
            display: flex;
            flex-direction: column;
            width: 100%;
            height: 400%;
            transform: translate3d(
              0,
              calc(
                var(--active-section) *
                  -25%
              ),
              0
            );
            transition: transform
              var(
                --transition-ms,
                950ms
              )
              cubic-bezier(
                0.76,
                0,
                0.24,
                1
              );
            will-change: transform;
          }

          .hyve-home-section {
            position: relative;
            width: 100%;
            height: 25%;
            min-height: 0;
            flex: 0 0 25%;
            overflow: hidden;
          }

          .hyve-partners-content {
            max-height: calc(
              100dvh - 100px
            );
            overflow-y: auto;
            scrollbar-width: none;
          }

          .hyve-partners-content::-webkit-scrollbar {
            display: none;
          }
        }

        /* =================================================
           TABLET / MOBILE NORMAL SCROLL
        ================================================= */

        @media (max-width: 1023px) {
          .hyve-home-stage {
            height: auto;
            overflow: visible;
          }

          .hyve-home-track {
            display: flex;
            flex-direction: column;
            width: 100%;
            height: auto;
            transform: none !important;
            transition: none !important;
          }

          .hyve-home-section {
            width: 100%;
            height: auto;
            min-height: 0;
            flex: none;
            overflow: hidden;
          }

          .hyve-home-hero {
            min-height: calc(
              100dvh - 68px
            );
          }
        }

        /* =================================================
           HERO IMAGE ANIMATION
        ================================================= */

        @keyframes hyveHeroZoom {
          from {
            opacity: 0.6;
            transform: scale(1.12);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .hyve-hero-image {
          animation: hyveHeroZoom
            1.4s
            cubic-bezier(
              0.22,
              1,
              0.36,
              1
            )
            both;
        }

        /* =================================================
           HERO TEXT SLIDE RIGHT
        ================================================= */

        @keyframes hyveHeroTextEnter {
          from {
            opacity: 0;
            transform: translateX(
              -80px
            );
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .hyve-hero-enter {
          opacity: 0;
          animation: hyveHeroTextEnter
            950ms
            cubic-bezier(
              0.22,
              1,
              0.36,
              1
            )
            forwards;
        }

        .hyve-hero-delay-1 {
          animation-delay: 150ms;
        }

        .hyve-hero-delay-2 {
          animation-delay: 300ms;
        }

        .hyve-hero-delay-3 {
          animation-delay: 450ms;
        }

        .hyve-hero-delay-4 {
          animation-delay: 600ms;
        }

        /* =================================================
           SCROLL ARROW
        ================================================= */

        @keyframes hyveArrowBounce {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(
              8px
            );
          }
        }

        .hyve-scroll-arrow {
          animation: hyveArrowBounce
            1.8s
            ease-in-out
            infinite;
        }

        /* =================================================
           EVENT CARD
        ================================================= */

        .hyve-event-card {
          transition:
            transform 350ms ease,
            box-shadow 350ms ease,
            border-color 350ms ease;
        }

        .hyve-event-card:hover {
          transform: translateY(
            -5px
          );
        }

        /* =================================================
           EVENT CAROUSEL
        ================================================= */

        @keyframes hyveEventSlide {
          from {
            opacity: 0;
            transform: translateX(
              40px
            );
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .hyve-event-slide {
          animation: hyveEventSlide
            450ms
            cubic-bezier(
              0.22,
              1,
              0.36,
              1
            )
            both;
        }

        /* =================================================
           FEATURE CARDS
        ================================================= */

        .hyve-feature-card {
          transition:
            transform 450ms ease,
            box-shadow 450ms ease;
        }

        .hyve-feature-card:hover {
          box-shadow:
            0 20px 50px
            rgba(0, 0, 0, 0.2);
        }

        /* =================================================
           PRESENTING PARTNER FADE
        ================================================= */

        @keyframes hyvePresentingFade {
          from {
            opacity: 0;
            transform: translateY(
              15px
            );
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hyve-presenting-fade {
          animation: hyvePresentingFade
            650ms ease both;
        }

        /* =================================================
           CONTINUOUS PARTNER TICKER

           Four logos visible at once.
           Both copies move together.
        ================================================= */

        @keyframes hyvePartnerTickerMove {
          from {
            transform: translate3d(
              0,
              0,
              0
            );
          }

          to {
            transform: translate3d(
              -50%,
              0,
              0
            );
          }
        }

        .hyve-partner-ticker {
          display: flex;
          width: max-content;
          animation:
            hyvePartnerTickerMove
            var(
              --ticker-duration,
              40s
            )
            linear infinite;
          will-change: transform;
        }

        .hyve-partner-ticker:hover {
          animation-play-state: paused;
        }

        /* =================================================
           MOBILE PARTNER LOGOS
        ================================================= */

        @media (max-width: 639px) {
          .hyve-partner-ticker img {
            max-width: 100%;
          }
        }

        /* =================================================
           REDUCED MOTION
        ================================================= */

        @media (
          prefers-reduced-motion: reduce
        ) {
          .hyve-home-track {
            transition: none;
          }

          .hyve-hero-image,
          .hyve-hero-enter,
          .hyve-scroll-arrow,
          .hyve-event-slide,
          .hyve-presenting-fade {
            animation: none;
            opacity: 1;
            transform: none;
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
   HERO STAT
========================================================= */

function HeroStat({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <div className="flex flex-col items-start">
      <span className="text-[26px] font-black leading-none text-white sm:text-[34px]">
        {number}
      </span>

      <span className="mt-2 text-[9px] font-black uppercase tracking-[0.08em] text-white/75">
        {label}
      </span>
    </div>
  );
}
