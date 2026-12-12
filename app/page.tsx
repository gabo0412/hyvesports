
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
  "Race Results & Photos",
  "Our Mission",
  "Our Partners",
];

const GARMIN_RESULTS_URL =
  "https://sporthive.com/events/s/1b8c7d6b-c0e0-4099-97c8-d5dde6c16078";

const TRANSITION_MS = 950;
const EVENT_REFRESH_MS = 30_000;

const PARTNER_GROUP_INTERVAL_MS = 3000;
const PRESENTING_INTERVAL_MS = 3500;
const PARTNER_TRANSITION_MS = 550;
const LOGOS_PER_GROUP = 4;

const PARTNERSHIP_EMAIL = "sponsorships@hyvesport.com";

const PARTNERSHIP_EMAIL_LINK =
  `mailto:${PARTNERSHIP_EMAIL}?subject=${encodeURIComponent(
    "HyveSports Partnership Inquiry"
  )}`;

/* =========================================================
   PARTNER LOGO SIZE SETTINGS

   Adjust these values to change the sizes.
========================================================= */

const PARTNER_LOGO_SIZES = {
  presenting: {
    maxWidth: 760,
    maxHeight: 170,
  },
  official: {
    maxWidth: 310,
    maxHeight: 130,
  },
  supporting: {
    maxWidth: 290,
    maxHeight: 115,
  },
};

/* =========================================================
   TYPES
========================================================= */

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

type PartnerTierProps = {
  title: string;
  logos: string[];
  mode: "single" | "grouped";
  interval?: number;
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
  "Greencross.png",
  "Zonrox.png",
];

/* =========================================================
   HELPERS
========================================================= */

function partnerImagePath(filename: string) {
  return `/images/partners/${encodeURIComponent(filename)}`;
}

function partnerAlt(filename: string) {
  return filename.replace(/\.[^.]+$/, "");
}

function groupItems<T>(
  items: T[],
  size: number
): T[][] {
  const groups: T[][] = [];

  for (
    let index = 0;
    index < items.length;
    index += size
  ) {
    groups.push(items.slice(index, index + size));
  }

  return groups;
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
    days: Math.floor(difference / 86_400_000),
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
      setTimeLeft(calculateTimeLeft(targetDate));
    };

    update();

    const interval = window.setInterval(
      update,
      1000
    );

    return () => {
      window.clearInterval(interval);
    };
  }, [targetDate]);

  return (
    <div className="bg-black px-3 py-3">
      <p className="mb-2 text-center text-[8px] font-black uppercase tracking-[0.16em] text-[#FFD400]">
        EVENT STARTS IN
      </p>

      <div className="grid grid-cols-4 gap-1.5">
        {[
          { label: "DAYS", value: timeLeft.days },
          { label: "HRS", value: timeLeft.hours },
          { label: "MIN", value: timeLeft.minutes },
          { label: "SEC", value: timeLeft.seconds },
        ].map((item) => (
          <div
            key={item.label}
            className="flex min-h-[52px] flex-col items-center justify-center border border-white/20 bg-[#111]"
          >
            <span className="text-[18px] font-black leading-none text-white">
              {String(item.value).padStart(2, "0")}
            </span>

            <span className="mt-1.5 text-[7px] font-black uppercase text-white/60">
              {item.label}
            </span>
          </div>
        ))}
      </div>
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

      {event.targetDate ? (
        <CountdownTimer targetDate={event.targetDate} />
      ) : (
        <div className="flex min-h-[80px] items-center justify-center bg-black px-3">
          <span className="text-[9px] font-black uppercase text-[#FFD400]">
            EVENT DETAILS COMING SOON
          </span>
        </div>
      )}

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
   EVENT CAROUSEL CONTROLS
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
        <button
          type="button"
          disabled={current === 0}
          onClick={onPrevious}
          aria-label="Previous events"
          className="flex h-10 w-10 items-center justify-center border border-black bg-black text-lg font-black text-white hover:bg-[#FFD400] hover:text-black disabled:cursor-not-allowed disabled:bg-white disabled:text-black/20"
        >
          ←
        </button>

        <button
          type="button"
          disabled={current >= total - 1}
          onClick={onNext}
          aria-label="Next events"
          className="flex h-10 w-10 items-center justify-center border border-black bg-black text-lg font-black text-white hover:bg-[#FFD400] hover:text-black disabled:cursor-not-allowed disabled:bg-white disabled:text-black/20"
        >
          →
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   PARTNER LOGO

   BIGGER LOGOS:
   - Presenting: larger overall
   - Official: larger
   - Supporting: larger
   - LeGARDE: reduced individually
   - JCI: increased individually
========================================================= */
function PartnerLogo({
  filename,
  isPresenting = false,
  isOfficial = false,
}: {
  filename: string;
  isPresenting?: boolean;
  isOfficial?: boolean;
}) {
  const normalized = filename.toLowerCase();

  const isGarmin = normalized.includes("garmin");
  const isJCI = normalized.includes("jci");
  const isYakult = normalized.includes("yakult");
  const isLegarde = normalized.includes("legarde");
  const isHerbalife = normalized.includes("herbalife");
  const isSportsCentral =
    normalized.includes("sports central");

  /* =====================================================
     GENERAL LOGO SIZES

     These affect all logos in each partner tier.
  ===================================================== */

  // Supporting Partners
  let logoScale = 1.15;

  // Presenting Partners
  if (isPresenting) {
    logoScale = 1.20;
  }

  // Official Partners
  if (isOfficial) {
    logoScale = 1.20;
  }

  /* =====================================================
     INDIVIDUAL LOGO SIZES

     Change these values to adjust specific logos.
  ===================================================== */

  // LeGARDE — slightly smaller
  if (isLegarde) {
    logoScale = 0.85;
  }

  // JCI
  if (isPresenting && isJCI) {
    logoScale = 1.40;
  }

  // Garmin
  if (isPresenting && isGarmin) {
    logoScale = 1.20;
  }

  // Yakult — smaller to avoid oversized logo
  if (isPresenting && isYakult) {
    logoScale = 0.55;
  }

  // Herbalife
  if (isOfficial && isHerbalife) {
    logoScale = 1.30;
  }

  // Sports Central
  if (isOfficial && isSportsCentral) {
    logoScale = 1.30;
  }

  /* =====================================================
     LOGO CONTAINER SIZES

     These are already defined near the top of page.tsx.
  ===================================================== */

  const size = isPresenting
    ? PARTNER_LOGO_SIZES.presenting
    : isOfficial
      ? PARTNER_LOGO_SIZES.official
      : PARTNER_LOGO_SIZES.supporting;

  return (
    <div className="flex h-full w-full min-w-0 items-center justify-center overflow-hidden bg-transparent px-1 sm:px-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={partnerImagePath(filename)}
        alt={partnerAlt(filename)}
        loading={isPresenting ? "eager" : "lazy"}
        draggable={false}
        className="hyve-partner-logo block h-auto w-full object-contain object-center"
        style={{
          maxWidth: size.maxWidth,
          maxHeight: size.maxHeight,
          transform: `scale(${logoScale})`,
          transformOrigin: "center center",
        }}
      />
    </div>
  );
}
/* =========================================================
   PARTNER TIER CAROUSEL
========================================================= */

function PartnerTier({
  title,
  logos,
  mode,
  interval = PARTNER_GROUP_INTERVAL_MS,
}: PartnerTierProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const transitionTimer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  const isPresenting = mode === "single";
  const isOfficial = title === "OFFICIAL PARTNERS";

  const groups = useMemo(
    () =>
      isPresenting
        ? logos.map((logo) => [logo])
        : groupItems(logos, LOGOS_PER_GROUP),
    [logos, isPresenting]
  );

  const totalGroups = groups.length;

  const safeIndex =
    totalGroups > 0
      ? activeIndex % totalGroups
      : 0;

  const currentGroup = groups[safeIndex] ?? [];

  const nextGroup = useCallback(() => {
    if (totalGroups <= 1) return;

    setIsVisible(false);

    if (transitionTimer.current) {
      clearTimeout(transitionTimer.current);
    }

    transitionTimer.current = setTimeout(() => {
      setActiveIndex(
        (current) => (current + 1) % totalGroups
      );

      setIsVisible(true);
    }, 180);
  }, [totalGroups]);

  useEffect(() => {
    if (totalGroups <= 1) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    const timer = window.setInterval(
      nextGroup,
      isPresenting
        ? PRESENTING_INTERVAL_MS
        : interval
    );

    return () => {
      window.clearInterval(timer);

      if (transitionTimer.current) {
        clearTimeout(transitionTimer.current);
      }
    };
  }, [
    totalGroups,
    nextGroup,
    isPresenting,
    interval,
  ]);

  useEffect(() => {
    return () => {
      if (transitionTimer.current) {
        clearTimeout(transitionTimer.current);
      }
    };
  }, []);

  if (logos.length === 0) return null;

  const goToGroup = (index: number) => {
    if (totalGroups <= 1) return;

    if (transitionTimer.current) {
      clearTimeout(transitionTimer.current);
    }

    setActiveIndex(
      (index + totalGroups) % totalGroups
    );

    setIsVisible(true);
  };

  return (
    <div className="w-full min-w-0">
      <div className="mb-2 flex items-center justify-between gap-3">
        <h3 className="text-[9px] font-black uppercase tracking-[0.16em] text-black">
          {title}
        </h3>

        <div className="flex items-center gap-3">
          <span className="text-[8px] font-black uppercase text-black/35">
            {isPresenting
              ? `${safeIndex + 1} / ${logos.length}`
              : `${logos.length} PARTNERS`}
          </span>

          {!isPresenting && totalGroups > 1 && (
            <span className="text-[8px] font-black tabular-nums text-black/45">
              {safeIndex + 1}/{totalGroups}
            </span>
          )}
        </div>
      </div>

      <div
        className={`relative w-full overflow-hidden border-y border-black/10 ${
          isPresenting
            ? "h-[170px] sm:h-[185px]"
            : isOfficial
              ? "h-[190px] sm:h-[155px]"
              : "h-[180px] sm:h-[140px]"
        }`}
      >
        <div
          key={`${title}-${safeIndex}`}
          className={`hyve-partner-group flex h-full w-full items-center justify-center ${
            isVisible
              ? "hyve-partner-group-visible"
              : "hyve-partner-group-hidden"
          }`}
          style={
            {
              "--partner-transition":
                `${PARTNER_TRANSITION_MS}ms`,
            } as CSSProperties
          }
        >
          {isPresenting ? (
            <div className="flex h-full w-full items-center justify-center">
              <PartnerLogo
                filename={currentGroup[0]}
                isPresenting
              />
            </div>
          ) : (
            <div className="grid h-full w-full grid-cols-2 grid-rows-2 items-center sm:grid-cols-4 sm:grid-rows-1">
              {Array.from(
                { length: LOGOS_PER_GROUP },
                (_, index) => {
                  const filename = currentGroup[index];

                  return (
                    <div
                      key={filename ?? `empty-${index}`}
                      className="flex h-full min-w-0 items-center justify-center"
                    >
                      {filename ? (
                        <PartnerLogo
                          filename={filename}
                          isOfficial={isOfficial}
                        />
                      ) : null}
                    </div>
                  );
                }
              )}
            </div>
          )}
        </div>
      </div>

      {!isPresenting && totalGroups > 1 && (
        <div className="mt-2 flex items-center justify-center gap-2">
          {groups.map((_, index) => (
            <button
              key={`${title}-group-${index}`}
              type="button"
              aria-label={`Show ${title.toLowerCase()} group ${
                index + 1
              }`}
              aria-current={
                safeIndex === index
                  ? "true"
                  : undefined
              }
              onClick={() => goToGroup(index)}
              className={`h-[5px] rounded-full transition-all duration-300 ${
                safeIndex === index
                  ? "w-5 bg-[#D4AF00]"
                  : "w-[5px] bg-black/20 hover:bg-black/40"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   HERO STATS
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

/* =========================================================
   HOMEPAGE
========================================================= */

export default function HomePage() {
  /* LIVE EVENT DATE CHECK */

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

  /* PAGE STATE */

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
    () => groupItems(upcomingEvents, 4),
    [upcomingEvents]
  );

  const tabletPages = useMemo(
    () => groupItems(upcomingEvents, 2),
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

  /* RESPONSIVE SETTINGS */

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

    updateSettings();

    desktopQuery.addEventListener(
      "change",
      updateSettings
    );

    motionQuery.addEventListener(
      "change",
      updateSettings
    );

    return () => {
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

  /* DESKTOP SCROLL LOCK */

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

  /* SECTION NAVIGATION */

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

      if (unlockTimerRef.current !== null) {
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

  /* MOUSE WHEEL / KEYBOARD */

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

      if (
        target instanceof HTMLElement &&
        (
          target.isContentEditable ||
          [
            "INPUT",
            "TEXTAREA",
            "SELECT",
          ].includes(target.tagName)
        )
      ) {
        return;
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
      if (unlockTimerRef.current !== null) {
        window.clearTimeout(
          unlockTimerRef.current
        );
      }
    };
  }, []);

  /* MOBILE EVENT SWIPE */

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

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <main className="hyve-home-page min-h-screen w-full overflow-x-hidden bg-white text-black">
      <Header />

      {/* DESKTOP SLIDE INDICATORS */}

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

      {/* DESKTOP SLIDE STAGE */}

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
            <div className="absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/running-banner.png"
                alt="HyveSports"
                className="hyve-hero-image h-full w-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/65 to-black/10" />
            </div>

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
                  Creating unforgettable sporting experiences,
                  building communities, and inspiring people
                  through the power of sports.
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
                    <span className="ml-4">→</span>
                  </button>

                  <Link
                    href="/about-us"
                    className="inline-flex items-center border border-white/60 px-7 py-4 text-[11px] font-black uppercase text-white transition-colors hover:bg-white hover:text-black"
                  >
                    ABOUT US →
                  </Link>
                </div>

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
                        total={desktopPages.length}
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
                              desktopPages.length - 1,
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
                        total={tabletPages.length}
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
                              tabletPages.length - 1,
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
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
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

                    {upcomingEvents.length > 1 && (
                      <>
                        <CarouselControls
                          current={safeMobileIndex}
                          total={upcomingEvents.length}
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
                                upcomingEvents.length - 1,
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
                                  setMobileIndex(index)
                                }
                                className={`h-2 rounded-full transition-all ${
                                  index === safeMobileIndex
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
              SECTION 3 — GARMIN RACE RESULTS
          ================================================= */}

          <section className="hyve-home-section flex flex-col justify-center bg-[#08090b] px-5 py-10 text-white sm:px-8 lg:px-12">
            <div className="mx-auto w-full max-w-5xl border border-white/15 bg-white/[0.035] px-5 py-8 text-center sm:px-10 sm:py-10">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD400]">
                GARMIN RUN MARATHON SERIES · PHILIPPINES · 2026
              </p>
              <h2 className="mx-auto mt-4 max-w-3xl text-[30px] font-black leading-[1.05] tracking-[-0.04em] sm:text-[42px] lg:text-[50px]">
                Want to check your result for Garmin Run 2026?
              </h2>
              <p className="mt-4 text-[13px] text-white/65 sm:text-[15px]">
                Check your result or browse the race photo album.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <a
                  href={GARMIN_RESULTS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center bg-[#FFD400] px-6 text-[10px] font-black uppercase tracking-[0.07em] text-black transition-colors hover:bg-white sm:px-8"
                >
                  Check your result <span className="ml-3 text-base">↗</span>
                </a>
                <Link
                  href="/garmin2026-racephotos"
                  className="inline-flex min-h-12 items-center justify-center border border-white/40 px-6 text-[10px] font-black uppercase tracking-[0.07em] text-white transition-colors hover:border-[#FFD400] hover:text-[#FFD400] sm:px-8"
                >
                  View photo album <span className="ml-3 text-base">→</span>
                </Link>
              </div>
            </div>
          </section>

          {/* =================================================
              SECTION 4 — MORE FROM HYVESPORTS
          ================================================= */}

          <section className="hyve-home-section flex flex-col justify-center bg-white px-6 py-10 sm:px-10 lg:px-14">
            <div className="mx-auto w-full max-w-[1400px]">
              <div className="mb-5">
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
                  className="hyve-feature-card group relative flex min-h-[240px] flex-col justify-end overflow-hidden bg-black p-7 sm:min-h-[300px] lg:min-h-[min(40vh,350px)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/brand/running-banner.png"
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
                      Learn more about our journey,
                      our passion for sports, and
                      the experiences we create.
                    </p>

                    <span className="mt-5 inline-flex items-center border-b border-[#FFD400] pb-2 text-[11px] font-black uppercase text-white">
                      LEARN MORE
                      <span className="ml-4 text-[#FFD400]">
                        →
                      </span>
                    </span>
                  </div>
                </Link>

                {/* PARTNER WITH US CARD */}

                <Link
                  href="/partner-with-us"
                  className="hyve-feature-card group relative flex min-h-[240px] flex-col justify-end overflow-hidden bg-[#151515] p-7 sm:min-h-[300px] lg:min-h-[min(40vh,350px)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/brand/partner-with-us.png"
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
                      passionate sporting communities
                      and unforgettable events.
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

              {/* PARTNER WITH US CTA */}

              <div className="mt-5 flex flex-col gap-4 border border-[#FFD400]/30 bg-black px-5 py-5 text-white sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#FFD400]">
                    PARTNER WITH HYVESPORTS
                  </p>

                  <h3 className="mt-1 text-[21px] font-black uppercase leading-tight tracking-tight text-white sm:text-[26px]">
                    LET&apos;S CREATE SOMETHING{" "}
                    <span className="text-[#FFD400]">
                      EXTRAORDINARY.
                    </span>
                  </h3>

                  <p className="mt-2 max-w-[650px] text-[12px] leading-5 text-white/70">
                    Connect your brand with passionate
                    sporting communities. From event
                    sponsorships to brand activations,
                    let&apos;s create experiences that
                    make an impact.
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2">
                  <Link
                    href="/partner-with-us"
                    className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#FFD400] px-5 py-3 text-[10px] font-black uppercase tracking-[0.05em] text-black transition-colors hover:bg-white"
                  >
                    BECOME A PARTNER
                    <span aria-hidden="true">
                      ↗
                    </span>
                  </Link>

                  <a
                    href={PARTNERSHIP_EMAIL_LINK}
                    className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/60 px-5 py-3 text-[10px] font-black uppercase tracking-[0.05em] text-white transition-colors hover:bg-white hover:text-black"
                  >
                    EMAIL OUR TEAM
                    <span aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* =================================================
              SECTION 5 — OUR PARTNERS
          ================================================= */}

          <section className="hyve-home-section flex flex-col justify-center bg-[#f1f1ef] px-5 py-8 sm:px-8 lg:px-12">
            <div
              data-slide-scrollable
              className="hyve-partners-content mx-auto w-full max-w-[1400px]"
            >
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-black/10 pb-4">
                <div>
                  <p className="mb-2 text-[10px] font-black uppercase tracking-[0.16em] text-black/60">
                    THE BRANDS BEHIND THE EXPERIENCE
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
                <PartnerTier
                  title="PRESENTING PARTNERS"
                  logos={presentingPartnerLogos}
                  mode="single"
                />

                <PartnerTier
                  title="OFFICIAL PARTNERS"
                  logos={officialPartnerLogos}
                  mode="grouped"
                  interval={PARTNER_GROUP_INTERVAL_MS}
                />

                <PartnerTier
                  title="SUPPORTING PARTNERS"
                  logos={supportingPartnerLogos}
                  mode="grouped"
                  interval={PARTNER_GROUP_INTERVAL_MS}
                />
              </div>
            </div>
          </section>

        </div>
      </div>

      {/* =====================================================
          PAGE STYLES
      ===================================================== */}

      <style jsx global>{`

        .hyve-home-page {
          width: 100%;
          overflow-x: hidden;
        }

        /* DESKTOP FULL-SCREEN SLIDES */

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
            height: 500%;

            transform: translate3d(
              0,
              calc(var(--active-section) * -20%),
              0
            );

            transition:
              transform
              var(--transition-ms, 950ms)
              cubic-bezier(0.76, 0, 0.24, 1);

            will-change: transform;
          }

          .hyve-home-section {
            position: relative;
            width: 100%;
            height: 20%;
            min-height: 0;
            flex: 0 0 20%;
            overflow: hidden;
          }

          .hyve-partners-content {
            max-height: calc(100dvh - 100px);
            overflow-y: auto;
            scrollbar-width: none;
          }

          .hyve-partners-content::-webkit-scrollbar {
            display: none;
          }
        }

        /* TABLET / MOBILE NORMAL SCROLL */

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
            min-height: calc(100dvh - 68px);
          }
        }

        /* HERO IMAGE ANIMATION */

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
            1.4s ease-out both;
        }

        /* HERO TEXT ANIMATION */

        @keyframes hyveHeroEnter {
          from {
            opacity: 0;
            transform: translateX(-55px);
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .hyve-hero-enter {
          animation: hyveHeroEnter
            850ms ease-out both;
        }

        .hyve-hero-delay-1 {
          animation-delay: 120ms;
        }

        .hyve-hero-delay-2 {
          animation-delay: 240ms;
        }

        .hyve-hero-delay-3 {
          animation-delay: 360ms;
        }

        .hyve-hero-delay-4 {
          animation-delay: 480ms;
        }

        /* SCROLL ARROW */

        @keyframes hyveArrowFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(7px);
          }
        }

        .hyve-scroll-arrow {
          animation: hyveArrowFloat
            1.6s ease-in-out infinite;
        }

        /* EVENT CARD ANIMATION */

        @keyframes hyveEventSlideIn {
          from {
            opacity: 0;
            transform: translateX(35px);
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .hyve-event-slide {
          animation: hyveEventSlideIn
            450ms ease both;
        }

        .hyve-event-card {
          transform: translateY(0);
        }

        .hyve-event-card:hover {
          transform: translateY(-5px);
        }

        /* FEATURE CARDS */

        .hyve-feature-card {
          isolation: isolate;
          transition:
            box-shadow 350ms ease,
            transform 350ms ease;
        }

        .hyve-feature-card:hover {
          box-shadow:
            0 20px 45px rgba(0, 0, 0, 0.16);
        }

        /* PARTNER LOGO PRESENTATION */

        .hyve-partner-logo {
          display: block;
          height: auto;
          object-fit: contain;
          object-position: center;
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
        }

        /* PARTNER GROUP TRANSITION */

        .hyve-partner-group {
          transition:
            opacity var(
              --partner-transition,
              550ms
            ) ease,
            transform var(
              --partner-transition,
              550ms
            ) cubic-bezier(
              0.22, 1, 0.36, 1
            );

          will-change:
            opacity, transform;
        }

        .hyve-partner-group-visible {
          opacity: 1;
          transform: translateX(0);
        }

        .hyve-partner-group-hidden {
          opacity: 0;
          transform: translateX(-15px);
        }

        /* MOBILE PARTNER LOGOS */

        @media (max-width: 639px) {
          .hyve-partner-logo {
            width: 100% !important;
            height: 100% !important;
            max-width: 100% !important;
            max-height: 100% !important;
            transform: none !important;
            object-fit: contain;
          
          
            width: 100%;
          }
        }

        /* REDUCED MOTION */

        @media (
          prefers-reduced-motion: reduce
        ) {
          .hyve-home-track {
            transition: none !important;
          }

          .hyve-hero-image,
          .hyve-hero-enter,
          .hyve-scroll-arrow,
          .hyve-event-slide {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }

          .hyve-partner-group {
            transition: none !important;
          }
        }

      `}</style>
    </main>
  );
}

