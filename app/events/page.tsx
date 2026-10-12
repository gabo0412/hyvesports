
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import Header from "@/components/Header";
import { events, type EventItem } from "../data/event";

/* =========================================================
   SETTINGS
========================================================= */

const HEADER_HEIGHT = 68;

// Higher number = slower movement
const COMPLETED_CAROUSEL_SECONDS = 180;

const COMPLETED_POSTERS = [
  "/images/Completed 1.jpg",
  ...Array.from(
    { length: 49 },
    (_, index) => `/images/Completed ${index + 2}.jpeg`
  ),
];

/* =========================================================
   SCROLL REVEAL COMPONENT
========================================================= */

function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
}) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("events-reveal-visible");
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.08,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={`events-reveal events-reveal-${direction} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* =========================================================
   COUNTDOWN TIMER
========================================================= */

type CountdownValue = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function calculateCountdown(targetDate: string): CountdownValue {
  const target = new Date(targetDate).getTime();
  const difference = target - Date.now();

  if (!Number.isFinite(target) || difference <= 0) {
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

function CountdownTimer({
  targetDate,
}: {
  targetDate?: string;
}) {
  const [timeLeft, setTimeLeft] = useState<CountdownValue>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    if (!targetDate) return;

    const update = () => {
      setTimeLeft(calculateCountdown(targetDate));
    };

    update();

    const interval = window.setInterval(update, 1000);

    return () => window.clearInterval(interval);
  }, [targetDate]);

  if (!targetDate) return null;

  const values = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HRS", value: timeLeft.hours },
    { label: "MIN", value: timeLeft.minutes },
    { label: "SEC", value: timeLeft.seconds },
  ];

  return (
    <div className="border-b border-white/10 bg-black px-3 py-3">
      <p className="mb-2 text-center text-[9px] font-black uppercase tracking-[0.15em] text-[#FFD400]">
        EVENT STARTS IN
      </p>

      <div className="grid grid-cols-4 gap-1.5">
        {values.map((item) => (
          <div
            key={item.label}
            className="border border-white/15 bg-[#111] px-1 py-2 text-center"
          >
            <div className="text-[18px] font-black leading-none text-white">
              {String(item.value).padStart(2, "0")}
            </div>

            <div className="mt-1 text-[8px] font-black text-white/60">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   EVENT CARD
========================================================= */

function EventCard({
  event,
  onOpen,
}: {
  event: EventItem;
  onOpen: (event: EventItem) => void;
}) {
  return (
    <article className="group flex h-full w-[80vw] max-w-[350px] shrink-0 snap-center flex-col overflow-hidden border border-black/10 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:w-[45vw] lg:w-full lg:max-w-none">
      {/* POSTER */}

      <div className="relative h-[260px] shrink-0 overflow-hidden bg-black sm:h-[290px] lg:h-[clamp(170px,29vh,305px)]">
        <img
          src={event.image}
          alt={event.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

        <div className="absolute bottom-4 left-4 right-4 z-10">
          <h3 className="text-[20px] font-black uppercase leading-[0.95] tracking-[-0.03em] text-white">
            {event.title}
          </h3>
        </div>
      </div>

      {/* COUNTDOWN */}

      {event.targetDate && event.status === "UPCOMING" && (
        <CountdownTimer targetDate={event.targetDate} />
      )}

      {/* EVENT INFORMATION */}

      <div className="flex flex-1 flex-col bg-white p-4">
        <div className="flex gap-3 border-b border-black/10 pb-3">
          <div className="flex h-[55px] w-[48px] shrink-0 flex-col items-center justify-center border border-black/20">
            <span className="text-[9px] font-black text-black">
              {event.month}
            </span>

            <span className="text-[21px] font-black leading-none text-black">
              {event.day}
            </span>

            <span className="mt-1 text-[8px] font-black text-black/60">
              {event.year}
            </span>
          </div>

          <div className="min-w-0 pt-1">
            <p className="line-clamp-2 text-[10px] font-black uppercase leading-4 text-black">
              ● {event.location}
            </p>

            <p className="mt-1 line-clamp-2 text-[10px] font-black uppercase leading-4 text-black">
              {event.distance}
            </p>
          </div>
        </div>

        <p className="mt-3 line-clamp-1 text-[11px] font-black uppercase text-black">
          {event.title}
        </p>

        <p className="mb-4 mt-2 line-clamp-2 text-[11px] leading-[1.5] text-black/75">
          {event.description}
        </p>

        <button
          type="button"
          onClick={() => onOpen(event)}
          className="mt-auto flex w-full items-center justify-center border border-black bg-white px-4 py-3 text-[10px] font-black uppercase text-black transition-colors hover:bg-black hover:text-white"
        >
          VIEW DETAILS
          <span className="ml-3 text-[#D4AF00]">→</span>
        </button>
      </div>
    </article>
  );
}

/* =========================================================
   COMPLETED EVENTS CAROUSEL
========================================================= */

function CompletedCarousel({
  posters,
}: {
  posters: string[];
}) {
  if (posters.length === 0) {
    return (
      <div className="py-12 text-center text-sm text-black/50">
        Loading completed events...
      </div>
    );
  }

  const repeatedPosters = [...posters, ...posters];

  return (
    <div className="relative w-full overflow-hidden">
      {/* LEFT FADE */}

      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#f1f1ef] to-transparent lg:w-16" />

      {/* RIGHT FADE */}

      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#f1f1ef] to-transparent lg:w-16" />

      <div
        className="events-completed-track flex w-max"
        style={
          {
            "--completed-duration": `${COMPLETED_CAROUSEL_SECONDS}s`,
          } as CSSProperties
        }
      >
        {repeatedPosters.map((image, index) => (
          <div
            key={`${image}-${index}`}
            aria-hidden={index >= posters.length}
            className="w-[270px] shrink-0 px-2 sm:w-[310px] lg:w-[clamp(260px,25vw,370px)]"
          >
            <div className="group relative flex h-[380px] items-center justify-center overflow-hidden lg:h-[min(55vh,460px)]">
              <img
                src={image}
                alt={`Completed event ${
                  (index % posters.length) + 1
                }`}
                loading="lazy"
                draggable={false}
                className="block max-h-[90%] max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              <span className="absolute bottom-7 left-3 z-10 bg-[#FFD400] px-3 py-1.5 text-[9px] font-black uppercase text-black">
                COMPLETED
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   EVENT DETAILS ACCORDION
========================================================= */

function DetailAccordion({
  id,
  title,
  isOpen,
  onToggle,
  children,
}: {
  id: string;
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <section className="border-b border-white/15">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={id}
        className="flex w-full items-center justify-between gap-5 py-5 text-left hover:bg-white/[0.03]"
      >
        <span className="text-[11px] font-black uppercase tracking-[0.15em] text-white">
          {title}
        </span>

        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center border text-lg ${
            isOpen
              ? "border-[#FFD400] bg-[#FFD400] text-black"
              : "border-white/30 text-white"
          }`}
        >
          {isOpen ? "−" : "+"}
        </span>
      </button>

      <div
        id={id}
        className={`grid transition-all duration-300 ${
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-6 pt-1">{children}</div>
        </div>
      </div>
    </section>
  );
}

function DetailInfoBox({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="bg-black p-4">
      <p className="text-[9px] font-black uppercase text-white/40">
        {label}
      </p>

      <p className="mt-2 text-[12px] font-black uppercase leading-5 text-white">
        {value}
      </p>
    </div>
  );
}

/* =========================================================
   EVENT DETAILS POPUP
========================================================= */

function EventDetails({
  event,
  onClose,
}: {
  event: EventItem;
  onClose: () => void;
}) {
  const [openSections, setOpenSections] = useState<string[]>([]);

  const toggle = (id: string) => {
    setOpenSections((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const isOpen = (id: string) =>
    openSections.includes(id);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[200]">
      {/* BACKDROP */}

      <button
        type="button"
        aria-label="Close event details"
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />

      {/* PANEL */}

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`${event.title} details`}
        className="events-detail-panel absolute right-0 top-0 h-full w-full overflow-y-auto bg-black text-white shadow-2xl sm:w-[90%] lg:w-[720px]"
      >
        {/* HEADER */}

        <div className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-black px-5 py-4 lg:px-7">
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] font-black uppercase text-white hover:text-[#FFD400]"
          >
            ← BACK TO EVENTS
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close event details"
            className="flex h-10 w-10 items-center justify-center bg-[#FFD400] text-xl font-black text-black hover:bg-white"
          >
            ×
          </button>
        </div>

        {/* EVENT IMAGE */}

        <div className="relative h-[280px] overflow-hidden bg-black lg:h-[360px]">
          <img
            src={event.image}
            alt={event.title}
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" />

          <div className="absolute left-5 top-5 z-10 bg-black px-4 py-2 lg:left-7">
            <span className="text-[9px] font-black uppercase tracking-[0.12em] text-[#FFD400]">
              {event.category}
            </span>
          </div>

          <div className="absolute bottom-6 left-5 right-5 z-10 lg:left-7">
            <h2 className="text-3xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
              {event.title}
            </h2>

            <p className="mt-3 text-[11px] font-black uppercase text-[#FFD400]">
              {event.year}
            </p>
          </div>
        </div>

        {event.targetDate &&
          event.status === "UPCOMING" && (
            <CountdownTimer targetDate={event.targetDate} />
          )}

        {/* DETAILS */}

        <div className="bg-black px-5 py-8 lg:px-7 lg:py-10">
          <DetailAccordion
            id="event-overview"
            title="EVENT DETAILS"
            isOpen={isOpen("event-overview")}
            onToggle={() => toggle("event-overview")}
          >
            <p className="text-[15px] leading-7 text-white/80">
              {event.description}
            </p>
          </DetailAccordion>

          <DetailAccordion
            id="event-date"
            title="DATE & SCHEDULE"
            isOpen={isOpen("event-date")}
            onToggle={() => toggle("event-date")}
          >
            <div className="grid grid-cols-1 gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
              <DetailInfoBox
                label="DATE"
                value={`${event.month} ${event.day}, ${event.year}`}
              />

              {event.time && (
                <DetailInfoBox
                  label="EVENT TIME"
                  value={event.time}
                />
              )}
            </div>
          </DetailAccordion>

          <DetailAccordion
            id="event-location"
            title="LOCATION"
            isOpen={isOpen("event-location")}
            onToggle={() => toggle("event-location")}
          >
            <DetailInfoBox
              label="EVENT LOCATION"
              value={event.location}
            />
          </DetailAccordion>

          <DetailAccordion
            id="event-distance"
            title="RACE DISTANCES"
            isOpen={isOpen("event-distance")}
            onToggle={() => toggle("event-distance")}
          >
            <DetailInfoBox
              label="DISTANCE / CATEGORY"
              value={event.distance}
            />
          </DetailAccordion>

          <DetailAccordion
            id="event-category"
            title="SPORT / CATEGORY"
            isOpen={isOpen("event-category")}
            onToggle={() => toggle("event-category")}
          >
            <DetailInfoBox
              label="CATEGORY"
              value={event.category}
            />
          </DetailAccordion>

          {event.raceDetails &&
            event.raceDetails.length > 0 && (
              <DetailAccordion
                id="event-race-details"
                title="RACE CATEGORIES & FEES"
                isOpen={isOpen("event-race-details")}
                onToggle={() =>
                  toggle("event-race-details")
                }
              >
                <div className="space-y-3">
                  {event.raceDetails.map((race, index) => (
                    <div
                      key={`${race.distance}-${index}`}
                      className="border border-white/15 p-4"
                    >
                      <div className="flex justify-between gap-3">
                        <span className="font-black text-white">
                          {race.distance}
                        </span>

                        <span className="font-black text-[#FFD400]">
                          {race.fee}
                        </span>
                      </div>

                      <p className="mt-3 text-[13px] leading-6 text-white/80">
                        {race.description}
                      </p>

                      <p className="mt-3 text-[12px] leading-6 text-white/70">
                        {race.inclusions}
                      </p>
                    </div>
                  ))}
                </div>
              </DetailAccordion>
            )}

          {event.highlights &&
            event.highlights.length > 0 && (
              <DetailAccordion
                id="event-information"
                title="EVENT INFORMATION"
                isOpen={isOpen("event-information")}
                onToggle={() =>
                  toggle("event-information")
                }
              >
                <div className="grid grid-cols-1 border-l border-t border-white/15 sm:grid-cols-2">
                  {event.highlights.map((item, index) => (
                    <div
                      key={`${item}-${index}`}
                      className="border-b border-r border-white/15 p-4"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-[#FFD400]">
                          +
                        </span>

                        <p className="text-[12px] font-black uppercase leading-5 text-white">
                          {item}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </DetailAccordion>
            )}

          {event.extraTitle && event.extraText && (
            <DetailAccordion
              id="event-extra"
              title={event.extraTitle}
              isOpen={isOpen("event-extra")}
              onToggle={() => toggle("event-extra")}
            >
              <p className="text-[15px] leading-7 text-white/80">
                {event.extraText}
              </p>
            </DetailAccordion>
          )}

          {event.youtubeUrl && (
            <DetailAccordion
              id="event-video"
              title="VIDEO"
              isOpen={isOpen("event-video")}
              onToggle={() => toggle("event-video")}
            >
              {isOpen("event-video") && (
                <div className="aspect-video overflow-hidden border border-white/15">
                  <iframe
                    src={event.youtubeUrl}
                    title={`${event.title} video`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              )}
            </DetailAccordion>
          )}

          {event.gallery && event.gallery.length > 0 && (
            <DetailAccordion
              id="event-materials"
              title="EVENT MATERIALS"
              isOpen={isOpen("event-materials")}
              onToggle={() =>
                toggle("event-materials")
              }
            >
              <div className="space-y-4">
                {event.gallery.map((image, index) => (
                  <div
                    key={`${image}-${index}`}
                    className="overflow-hidden border border-white/15 bg-[#111]"
                  >
                    <img
                      src={image}
                      alt={`${event.title} material ${
                        index + 1
                      }`}
                      loading="lazy"
                      className="h-auto w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </DetailAccordion>
          )}

          {(event.registerUrl ||
            event.websiteUrl ||
            event.appUrl) && (
            <DetailAccordion
              id="event-registration"
              title="REGISTRATION"
              isOpen={isOpen("event-registration")}
              onToggle={() =>
                toggle("event-registration")
              }
            >
              <div className="space-y-3">
                {event.registerUrl && (
                  <a
                    href={event.registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center bg-[#FFD400] px-6 py-5 text-[11px] font-black uppercase text-black hover:bg-white"
                  >
                    REGISTER NOW →
                  </a>
                )}

                {event.websiteUrl && (
                  <a
                    href={event.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center border border-white/40 px-6 py-5 text-[11px] font-black uppercase text-white hover:bg-[#FFD400] hover:text-black"
                  >
                    VISIT OFFICIAL WEBSITE →
                  </a>
                )}

                {event.appUrl && (
                  <a
                    href={event.appUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center border border-white/40 px-6 py-5 text-[11px] font-black uppercase text-white hover:bg-[#FFD400] hover:text-black"
                  >
                    OPEN EVENT APP →
                  </a>
                )}
              </div>
            </DetailAccordion>
          )}

          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full border border-white/30 px-6 py-4 text-[11px] font-black uppercase text-white hover:bg-white hover:text-black"
          >
            ← BACK TO ALL EVENTS
          </button>
        </div>
      </aside>
    </div>
  );
}

/* =========================================================
   MAIN EVENTS PAGE
========================================================= */

export default function EventsPage() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  const [activeSection, setActiveSection] = useState(0);

  const [selectedEvent, setSelectedEvent] =
    useState<EventItem | null>(null);

  const [visibleStart, setVisibleStart] = useState(0);

  const [slideDirection, setSlideDirection] =
    useState<"left" | "right">("left");

  const [availableCompletedPosters, setAvailableCompletedPosters] =
    useState<string[]>([]);

  /* =======================================================
     LOAD COMPLETED POSTERS
  ======================================================= */

  useEffect(() => {
    let cancelled = false;

    const preload = (
      src: string
    ): Promise<string | null> =>
      new Promise((resolve) => {
        const image = new window.Image();

        image.onload = () => resolve(src);
        image.onerror = () => resolve(null);

        image.src = src;
      });

    const load = async () => {
      const results = await Promise.all(
        COMPLETED_POSTERS.map(preload)
      );

      if (cancelled) return;

      setAvailableCompletedPosters(
        results.filter(
          (src): src is string => src !== null
        )
      );
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, []);

  /* =======================================================
     EVENT DATA
  ======================================================= */

  const upcomingEvents = useMemo(() => {
    return events.filter(
      (event) => event.status === "UPCOMING"
    );
  }, []);

  /* =======================================================
     UPCOMING CAROUSEL
  ======================================================= */

  const visibleEvents = upcomingEvents.slice(
    visibleStart,
    visibleStart + 4
  );

  const canGoNext =
    visibleStart + 4 < upcomingEvents.length;

  const canGoPrevious = visibleStart > 0;

  const goNext = () => {
    if (!canGoNext) return;

    setSlideDirection("left");

    setVisibleStart((current) =>
      Math.min(
        current + 1,
        Math.max(0, upcomingEvents.length - 4)
      )
    );
  };

  const goPrevious = () => {
    if (!canGoPrevious) return;

    setSlideDirection("right");

    setVisibleStart((current) =>
      Math.max(0, current - 1)
    );
  };

  /* =======================================================
     FULL SCREEN SCROLL NAVIGATION
  ======================================================= */

  const goToSection = useCallback((index: number) => {
    const target = sectionRefs.current[index];

    if (!target) return;

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setActiveSection(index);
  }, []);

  const closeEvent = useCallback(() => {
    setSelectedEvent(null);
  }, []);

  /* =======================================================
     DETECT ACTIVE SECTION
  ======================================================= */

  useEffect(() => {
    const container = scrollContainerRef.current;

    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio -
              a.intersectionRatio
          );

        if (visible.length === 0) return;

        const index = Number(
          (visible[0].target as HTMLElement).dataset
            .section
        );

        if (!Number.isNaN(index)) {
          setActiveSection(index);
        }
      },
      {
        root: container,
        threshold: [0.25, 0.5, 0.75],
      }
    );

    sectionRefs.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="hyve-events-page h-[100dvh] overflow-hidden bg-white text-black">
      <Header />

      {/* =====================================================
          FULL SCREEN SCROLL CONTAINER
      ===================================================== */}

      <div
        ref={scrollContainerRef}
        className="events-fullscreen-scroll h-[calc(100dvh-68px)] overflow-y-auto overflow-x-hidden scroll-smooth lg:snap-y lg:snap-mandatory"
      >
        {/* ===================================================
            SCREEN 1 — FULL SCREEN HERO IMAGE
        =================================================== */}

        <section
          ref={(element) => {
            sectionRefs.current[0] = element;
          }}
          data-section="0"
          className="events-screen relative h-[calc(100dvh-68px)] min-h-[500px] w-full overflow-hidden bg-black lg:snap-start lg:snap-always"
        >
          {/* FULL WIDTH RUNNING BACKGROUND */}

          <div className="absolute inset-0">
            <img
              src="/images/running-banner.png"
              alt="HyveSports running event"
              className="events-hero-image h-full w-full object-cover object-center"
            />

            {/* DARK GRADIENT */}

            <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/65 to-black/15" />

            <div className="absolute inset-0 bg-black/15" />
          </div>

          {/* HERO CONTENT */}

          <div className="relative z-10 mx-auto flex h-full w-full max-w-[1500px] items-center px-6 sm:px-10 lg:px-12">
            <div className="max-w-[650px]">
              <Reveal direction="left">
                <span className="text-[11px] font-black uppercase tracking-[0.16em] text-white">
                  WE ARE HYVESPORTS
                </span>
              </Reveal>

              <Reveal direction="left" delay={140}>
                <h1 className="mt-5 text-[48px] font-black uppercase leading-[0.86] tracking-[-0.05em] text-white sm:text-[60px] lg:text-[76px]">
                  OUR{" "}
                  <span className="text-[#FFD400]">
                    EVENTS
                  </span>
                </h1>
              </Reveal>

              <Reveal direction="left" delay={260}>
                <p className="mt-6 max-w-[570px] text-[15px] leading-7 text-white">
                  From mass-participation races to
                  multisport competitions and emerging
                  sports, we create sporting experiences
                  that bring people together.
                </p>
              </Reveal>

              <Reveal direction="left" delay={380}>
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => goToSection(1)}
                    className="inline-flex items-center bg-white px-7 py-4 text-[11px] font-black uppercase text-black transition-colors duration-300 hover:bg-[#FFD400]"
                  >
                    EXPLORE EVENTS
                    <span className="ml-5 text-[#D4AF00]">
                      →
                    </span>
                  </button>
                </div>
              </Reveal>
            </div>
          </div>

          {/* SCROLL INDICATOR */}

          <button
            type="button"
            onClick={() => goToSection(1)}
            aria-label="Scroll to upcoming events"
            className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-white lg:flex"
          >
            <span className="text-[9px] font-black uppercase tracking-[0.2em]">
              SCROLL TO EXPLORE
            </span>

            <span className="events-scroll-arrow text-xl text-[#FFD400]">
              ↓
            </span>
          </button>
        </section>

        {/* ===================================================
            SCREEN 2 — UPCOMING EVENTS
        =================================================== */}

        <section
          ref={(element) => {
            sectionRefs.current[1] = element;
          }}
          data-section="1"
          id="upcoming-events"
          className="events-screen relative min-h-[calc(100dvh-68px)] bg-[#f1f1ef] lg:h-[calc(100dvh-68px)] lg:snap-start lg:snap-always lg:overflow-y-auto"
        >
          <div className="relative mx-auto flex min-h-[calc(100dvh-68px)] max-w-[1320px] flex-col justify-center px-5 py-8 lg:px-8">
            <Reveal>
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-4">
                <div>
                  <p className="mb-2 text-[10px] font-black uppercase tracking-[0.16em] text-black/60">
                    DISCOVER OUR RACES
                  </p>

                  <h2 className="text-[35px] font-black uppercase leading-none tracking-[-0.04em] text-black sm:text-[45px] lg:text-[clamp(32px,4vw,54px)]">
                    UPCOMING{" "}
                    <span className="text-[#D4AF00]">
                      EVENTS
                    </span>
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => goToSection(2)}
                  className="text-[10px] font-black uppercase tracking-[0.08em] text-black transition-colors hover:text-[#D4AF00]"
                >
                  COMPLETED EVENTS →
                </button>
              </div>
            </Reveal>

            {upcomingEvents.length > 0 ? (
              <Reveal delay={130}>
                <div className="relative">
                  {/* PREVIOUS BUTTON */}

                  <button
                    type="button"
                    onClick={goPrevious}
                    disabled={!canGoPrevious}
                    aria-label="Previous events"
                    className={`absolute -left-5 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-black bg-white text-xl shadow-lg lg:flex ${
                      canGoPrevious
                        ? "hover:bg-[#FFD400]"
                        : "pointer-events-none opacity-20"
                    }`}
                  >
                    ←
                  </button>

                  {/* MOBILE EVENT CAROUSEL */}

                  <div className="events-hide-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:hidden">
                    {upcomingEvents.map((event) => (
                      <EventCard
                        key={`mobile-${event.id}`}
                        event={event}
                        onOpen={setSelectedEvent}
                      />
                    ))}
                  </div>

                  {/* DESKTOP EVENT CAROUSEL */}

                  <div className="hidden overflow-hidden lg:block">
                    <div
                      key={visibleStart}
                      className={
                        slideDirection === "left"
                          ? "events-slide-left"
                          : "events-slide-right"
                      }
                    >
                      <div className="grid grid-cols-4 items-stretch gap-5">
                        {visibleEvents.map((event) => (
                          <EventCard
                            key={event.id}
                            event={event}
                            onOpen={setSelectedEvent}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* NEXT BUTTON */}

                  <button
                    type="button"
                    onClick={goNext}
                    disabled={!canGoNext}
                    aria-label="Next events"
                    className={`absolute -right-5 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-black bg-white text-xl shadow-lg lg:flex ${
                      canGoNext
                        ? "hover:bg-[#FFD400]"
                        : "pointer-events-none opacity-20"
                    }`}
                  >
                    →
                  </button>
                </div>
              </Reveal>
            ) : (
              <div className="py-12 text-center text-sm text-black/60">
                No upcoming events at the moment.
              </div>
            )}

            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => goToSection(2)}
                className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.12em] text-black/60 hover:text-black"
              >
                SCROLL FOR COMPLETED EVENTS
                <span className="events-scroll-arrow text-lg text-[#D4AF00]">
                  ↓
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* ===================================================
            SCREEN 3 — COMPLETED EVENTS
        =================================================== */}

        <section
          ref={(element) => {
            sectionRefs.current[2] = element;
          }}
          data-section="2"
          id="completed-events"
          className="events-screen relative flex min-h-[calc(100dvh-68px)] flex-col justify-center overflow-hidden bg-[#f1f1ef] lg:h-[calc(100dvh-68px)] lg:snap-start lg:snap-always"
        >
          <div className="mx-auto w-full max-w-[1320px] px-5 pt-8 lg:px-8">
            <Reveal>
              <div className="mb-7 border-b border-black/10 pb-5">
                <p className="mb-2 text-[10px] font-black uppercase tracking-[0.16em] text-black/60">
                  OUR JOURNEY
                </p>

                <h2 className="text-[35px] font-black uppercase leading-none tracking-[-0.04em] text-black sm:text-[45px] lg:text-[54px]">
                  COMPLETED{" "}
                  <span className="text-[#D4AF00]">
                    EVENTS
                  </span>
                </h2>
              </div>
            </Reveal>
          </div>

          <Reveal delay={130}>
            <CompletedCarousel
              posters={availableCompletedPosters}
            />
          </Reveal>

          <div className="mx-auto mt-6 flex w-full max-w-[1320px] items-center justify-between px-5 pb-8 lg:px-8">
            <p className="text-[10px] font-black uppercase tracking-[0.12em] text-black/50">
              A LEGACY OF SPORTING EXPERIENCES
            </p>

            <button
              type="button"
              onClick={() => goToSection(0)}
              className="text-[10px] font-black uppercase text-black hover:text-[#D4AF00]"
            >
              BACK TO TOP ↑
            </button>
          </div>
        </section>
      </div>

      {/* =====================================================
          DESKTOP SECTION INDICATORS
      ===================================================== */}

      <div className="pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
        {["OUR EVENTS", "UPCOMING", "COMPLETED"].map(
          (label, index) => (
            <button
              key={label}
              type="button"
              aria-label={`Go to ${label}`}
              aria-current={
                activeSection === index
                  ? "step"
                  : undefined
              }
              onClick={() => goToSection(index)}
              className={`pointer-events-auto h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                activeSection === index
                  ? "scale-125 border-[#FFD400] bg-[#FFD400]"
                  : "border-black/40 bg-white/70 hover:bg-[#FFD400]"
              }`}
            />
          )
        )}
      </div>

      {/* =====================================================
          EVENT DETAILS POPUP
      ===================================================== */}

      {selectedEvent && (
        <EventDetails
          key={selectedEvent.id}
          event={selectedEvent}
          onClose={closeEvent}
        />
      )}

      {/* =====================================================
          PAGE ANIMATIONS
      ===================================================== */}

      <style jsx global>{`
        /* FULL SCREEN SCROLL */

        .hyve-events-page {
          height: 100dvh;
          overflow: hidden;
        }

        .events-fullscreen-scroll {
          scroll-behavior: smooth;
          overscroll-behavior-y: contain;
        }

        .events-screen {
          scroll-snap-align: start;
        }

        /* SCROLL REVEAL */

        .events-reveal {
          opacity: 0;
          transition:
            opacity 1000ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 1000ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .events-reveal-up {
          transform: translateY(65px);
        }

        .events-reveal-left {
          transform: translateX(-75px);
        }

        .events-reveal-right {
          transform: translateX(75px);
        }

        .events-reveal-visible {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }

        /* FULL SCREEN HERO IMAGE ANIMATION */

        @keyframes eventsHeroEnter {
          from {
            opacity: 0.5;
            transform: scale(1.12);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .events-hero-image {
          animation: eventsHeroEnter 1.4s
            cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        /* SCROLL INDICATOR */

        @keyframes eventsArrowBounce {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(7px);
          }
        }

        .events-scroll-arrow {
          animation: eventsArrowBounce 1.8s ease-in-out infinite;
        }

        /* UPCOMING EVENTS CAROUSEL */

        @keyframes eventsSlideLeft {
          from {
            opacity: 0;
            transform: translateX(45px);
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes eventsSlideRight {
          from {
            opacity: 0;
            transform: translateX(-45px);
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .events-slide-left {
          animation: eventsSlideLeft 450ms
            cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .events-slide-right {
          animation: eventsSlideRight 450ms
            cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        /* COMPLETED EVENTS CAROUSEL */

        @keyframes eventsCompletedMove {
          from {
            transform: translate3d(0, 0, 0);
          }

          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .events-completed-track {
          animation: eventsCompletedMove
            var(--completed-duration, 180s)
            linear infinite;
          will-change: transform;
        }

        .events-completed-track:hover {
          animation-play-state: paused;
        }

        /* EVENT DETAILS PANEL */

        @keyframes eventsDetailEnter {
          from {
            opacity: 0;
            transform: translateX(100%);
          }

          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .events-detail-panel {
          animation: eventsDetailEnter 450ms
            cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        /* HIDE MOBILE SCROLLBAR */

        .events-hide-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .events-hide-scrollbar::-webkit-scrollbar {
          display: none;
        }

        /* MOBILE */

        @media (max-width: 1023px) {
          .events-fullscreen-scroll {
            scroll-snap-type: none;
          }

          .events-screen {
            scroll-snap-align: none;
          }

          .events-reveal-up {
            transform: translateY(35px);
          }

          .events-reveal-left {
            transform: translateX(-35px);
          }

          .events-reveal-right {
            transform: translateX(35px);
          }

          .events-reveal-visible {
            transform: none;
          }
        }

        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {
          .events-fullscreen-scroll {
            scroll-behavior: auto;
          }

          .events-reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }

          .events-hero-image,
          .events-scroll-arrow,
          .events-slide-left,
          .events-slide-right,
          .events-detail-panel {
            animation: none;
          }

          .events-completed-track {
            animation-play-state: paused;
          }
        }
      `}</style>
    </main>
  );
}
