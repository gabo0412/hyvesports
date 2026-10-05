"use client";

import Link from "next/link";
import Header from "@/components/Header";
import { useEffect, useMemo, useState, type ReactNode } from "react";

import type { EventItem } from "../data/event";
import { events } from "../data/event";

const tabs = [
  "ALL EVENTS",
  "UPCOMING EVENTS",
  "COMPLETED EVENTS",
];

/* =========================================================
   COUNTDOWN
========================================================= */

function CountdownTimer({
  targetDate,
}: {
  targetDate?: string;
}) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    if (!targetDate) {
      return;
    }

    const calculateTimeLeft = () => {
      const difference =
        new Date(targetDate).getTime() - new Date().getTime();

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });

        return;
      }

      setTimeLeft({
        days: Math.floor(
          difference / (1000 * 60 * 60 * 24)
        ),
        hours: Math.floor(
          (difference / (1000 * 60 * 60)) % 24
        ),
        minutes: Math.floor(
          (difference / (1000 * 60)) % 60
        ),
        seconds: Math.floor(
          (difference / 1000) % 60
        ),
      });
    };

    calculateTimeLeft();

    const timer = window.setInterval(
      calculateTimeLeft,
      1000
    );

    return () => {
      window.clearInterval(timer);
    };
  }, [targetDate]);

  if (!targetDate) {
    return null;
  }

  return (
    <div className="relative overflow-hidden border-b border-white/10 bg-black px-4 py-5">
      <p className="mb-4 text-center text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD400]">
        EVENT STARTS IN
      </p>

      <div className="grid grid-cols-4 gap-2">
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
    <div className="border border-white/15 bg-[#111] px-2 py-3 text-center">
      <div className="text-[22px] font-black leading-none tracking-[-0.04em] text-white sm:text-[24px]">
        {String(value).padStart(2, "0")}
      </div>

      <div className="mt-2 text-[8px] font-black uppercase tracking-[0.12em] text-white/60">
        {label}
      </div>
    </div>
  );
}

/* =========================================================
   DETAIL ACCORDION

   Reusable accordion used by the event details panel.

   All accordions are CLOSED by default.
   Each accordion has its own ID, so they are independent.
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
        className="flex w-full items-center justify-between gap-5 py-5 text-left transition-colors hover:bg-white/[0.03]"
      >
        <div className="flex min-w-0 items-center">
          <span className="text-[10px] font-black uppercase tracking-[0.15em] text-white sm:text-[11px]">
            {title}
          </span>
        </div>

        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center border text-lg font-light transition-all ${
            isOpen
              ? "border-[#FFD400] bg-[#FFD400] text-black"
              : "border-white/30 bg-black text-white"
          }`}
        >
          {isOpen ? "−" : "+"}
        </span>
      </button>

      <div
        id={id}
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-6 pt-1">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   DETAIL INFO BOX
========================================================= */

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
   EVENT CARD
========================================================= */

function EventCard({
  event,
  selectedEvent,
  onOpen,
  activeTab,
  mobile = false,
}: {
  event: EventItem;
  selectedEvent: EventItem | null;
  onOpen: (event: EventItem) => void;
  activeTab: string;
  mobile?: boolean;
}) {
  const isSelected =
    selectedEvent?.id === event.id;

  if (mobile) {
    return (
      <article
        key={`mobile-${activeTab}-${event.id}`}
        className={`group flex w-[82vw] min-w-[82vw] max-w-[360px] shrink-0 snap-center flex-col overflow-hidden border bg-white transition-all duration-300 sm:w-[48vw] sm:min-w-[48vw] ${
          isSelected
            ? "border-black shadow-[0_0_0_2px_#000000]"
            : "border-black/10"
        }`}
      >
        {/* POSTER */}

        <div className="relative h-[330px] shrink-0 overflow-hidden bg-black">
          <img
            src={event.image}
            alt={event.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

          <div className="absolute bottom-6 left-4 right-4 z-10">
            <h2 className="text-[23px] font-black uppercase leading-[0.95] tracking-[-0.03em] text-white">
              {event.title}
            </h2>
          </div>
        </div>

        {/* COUNTDOWN */}

        {event.targetDate &&
          event.status === "UPCOMING" && (
            <CountdownTimer
              targetDate={event.targetDate}
            />
          )}

        {/* BODY */}

        <div className="flex flex-1 flex-col bg-white p-5">
          <div className="flex gap-4 border-b border-black/10 pb-5">
            <div className="flex h-[64px] w-[52px] shrink-0 flex-col items-center justify-center border border-black/20">
              <span className="text-[10px] font-black text-black">
                {event.month}
              </span>

              <span className="text-[23px] font-black leading-none text-black">
                {event.day}
              </span>

              <span className="mt-1 text-[8px] font-black text-black/60">
                {event.year}
              </span>
            </div>

            <div className="pt-1">
              <p className="text-[10px] font-black uppercase leading-5 text-black">
                ● {event.location}
              </p>

              <p className="mt-2 text-[10px] font-black uppercase leading-5 text-black">
                {event.distance}
              </p>
            </div>
          </div>

          <p className="mt-5 text-[12px] font-black uppercase leading-5 text-black">
            {event.title}
          </p>

          <p className="mt-3 line-clamp-4 text-[11px] leading-[1.6] text-black/75">
            {event.description}
          </p>

          <button
            type="button"
            onClick={() => onOpen(event)}
            className="mt-auto flex w-full items-center justify-center border border-black bg-white px-4 py-3.5 text-[10px] font-black uppercase text-black transition-all hover:bg-black hover:text-white"
          >
            VIEW DETAILS

            <span className="ml-4 text-[#D4AF00]">
              →
            </span>
          </button>
        </div>
      </article>
    );
  }

  return (
    <article
      key={`${activeTab}-${event.id}`}
      className={`group flex h-full flex-col overflow-hidden border bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(0,0,0,0.12)] ${
        isSelected
          ? "border-black shadow-[0_0_0_2px_#000000]"
          : "border-black/10"
      }`}
    >
      {/* POSTER */}

      <div className="relative h-[305px] shrink-0 overflow-hidden bg-black">
        <img
          src={event.image}
          alt={event.title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

        <div className="absolute bottom-6 left-4 right-4 z-10">
          <h2 className="text-[23px] font-black uppercase leading-[0.95] tracking-[-0.03em] text-white">
            {event.title}
          </h2>
        </div>
      </div>

      {/* COUNTDOWN */}

      {event.targetDate &&
        event.status === "UPCOMING" && (
          <CountdownTimer
            targetDate={event.targetDate}
          />
        )}

      {/* BODY */}

      <div className="flex flex-1 flex-col bg-white p-5">
        <div className="flex gap-4 border-b border-black/10 pb-5">
          <div className="flex h-[64px] w-[52px] shrink-0 flex-col items-center justify-center border border-black/20">
            <span className="text-[10px] font-black text-black">
              {event.month}
            </span>

            <span className="text-[23px] font-black leading-none text-black">
              {event.day}
            </span>

            <span className="mt-1 text-[8px] font-black text-black/60">
              {event.year}
            </span>
          </div>

          <div className="pt-1">
            <p className="text-[10px] font-black uppercase leading-5 text-black">
              ● {event.location}
            </p>

            <p className="mt-2 text-[10px] font-black uppercase leading-5 text-black">
              {event.distance}
            </p>
          </div>
        </div>

        <p className="mt-5 text-[12px] font-black uppercase leading-5 text-black">
          {event.title}
        </p>

        <p className="mt-3 line-clamp-4 text-[11px] leading-[1.6] text-black/75">
          {event.description}
        </p>

        <button
          type="button"
          onClick={() => onOpen(event)}
          className="mt-auto flex w-full items-center justify-center border border-black bg-white px-4 py-3.5 text-[10px] font-black uppercase text-black transition-all hover:bg-black hover:text-white"
        >
          VIEW DETAILS

          <span className="ml-4 text-[#D4AF00]">
            →
          </span>
        </button>
      </div>
    </article>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function EventsPage() {
  const [activeTab, setActiveTab] =
    useState("ALL EVENTS");

  const [selectedEvent, setSelectedEvent] =
    useState<EventItem | null>(null);

  /* =========================================================
     EVENT DETAIL ACCORDIONS

     Each section is independent.
     Multiple sections can be open at the same time.

     IMPORTANT:
     The actual event information is still edited in:
     app/data/event.ts

     See the comments in that file for where to put:
     - description
     - date / month / day / year
     - location
     - distance
     - category
     - time
     - highlights
     - extraTitle / extraText
     - gallery
     - youtubeUrl
     - registerUrl / websiteUrl
  ========================================================= */

  const [openDetailSections, setOpenDetailSections] =
    useState<string[]>([]);

  const [slideDirection, setSlideDirection] =
    useState<"left" | "right">("left");

  const [visibleStart, setVisibleStart] =
    useState(0);

  const [completedStart, setCompletedStart] =
    useState(0);

  const [
    availableCompletedPosters,
    setAvailableCompletedPosters,
  ] = useState<string[]>([]);

  /* =========================================================
     COMPLETED POSTER FILES
  ========================================================= */

  const completedPosterImages = useMemo(
    () => [
      "/images/Completed 1.jpg",
      ...Array.from(
        { length: 49 },
        (_, index) =>
          `/images/Completed ${index + 2}.jpeg`
      ),
    ],
    []
  );

  /* =========================================================
     PRELOAD COMPLETED POSTERS
  ========================================================= */

  useEffect(() => {
    let cancelled = false;

    const preloadImage = (
      src: string
    ): Promise<string | null> => {
      return new Promise((resolve) => {
        const image = new window.Image();

        image.onload = () => {
          resolve(src);
        };

        image.onerror = () => {
          resolve(null);
        };

        image.src = src;
      });
    };

    const loadCompletedPosters =
      async () => {
        const results =
          await Promise.all(
            completedPosterImages.map(
              (src) =>
                preloadImage(src)
            )
          );

        if (cancelled) {
          return;
        }

        const validImages =
          results.filter(
            (
              src
            ): src is string =>
              src !== null
          );

        setAvailableCompletedPosters(
          validImages
        );
      };

    void loadCompletedPosters();

    return () => {
      cancelled = true;
    };
  }, [completedPosterImages]);

  /* =========================================================
     UPCOMING EVENTS
  ========================================================= */

  const activeUpcomingEvents =
    useMemo(() => {
      const now =
        new Date().getTime();

      return events.filter(
        (event: EventItem) => {
          if (
            event.status !==
            "UPCOMING"
          ) {
            return false;
          }

          if (
            !event.targetDate
          ) {
            return true;
          }

          return (
            new Date(
              event.targetDate
            ).getTime() > now
          );
        }
      );
    }, []);

  /* =========================================================
     COMPLETED EVENTS
  ========================================================= */

  const completedEvents =
    useMemo(() => {
      return events.filter(
        (event: EventItem) =>
          event.status ===
          "COMPLETED"
      );
    }, []);

  /* =========================================================
     FILTER EVENTS
  ========================================================= */

  const filteredEvents =
    activeTab ===
    "UPCOMING EVENTS"
      ? activeUpcomingEvents
      : activeTab ===
          "COMPLETED EVENTS"
        ? completedEvents
        : [
            ...activeUpcomingEvents,
            ...completedEvents,
          ];

  /* =========================================================
     DESKTOP EVENT SLIDER
  ========================================================= */

  const visibleEvents =
    filteredEvents.slice(
      visibleStart,
      visibleStart + 4
    );

  const canGoNext =
    visibleStart + 4 <
    filteredEvents.length;

  const canGoPrevious =
    visibleStart > 0;

  /* =========================================================
     COMPLETED POSTERS
  ========================================================= */

  const completedPosterCount =
    availableCompletedPosters.length;

  const visibleCompletedPosters =
    availableCompletedPosters.slice(
      completedStart,
      completedStart + 4
    );

  const canGoNextCompleted =
    completedStart + 4 <
    completedPosterCount;

  const canGoPreviousCompleted =
    completedStart > 0;

  const completedPageCount =
    completedPosterCount <= 4
      ? 1
      : 1 +
        Math.ceil(
          (completedPosterCount - 4) /
            3
        );

  const completedCurrentPage =
    Math.min(
      completedPageCount - 1,
      Math.round(
        completedStart / 3
      )
    );

  /* =========================================================
     NEXT EVENT
  ========================================================= */

  const goNext = () => {
    if (!canGoNext) {
      return;
    }

    setSlideDirection("left");

    setVisibleStart(
      (current) =>
        Math.min(
          current + 1,
          Math.max(
            0,
            filteredEvents.length - 4
          )
        )
    );
  };

  /* =========================================================
     PREVIOUS EVENT
  ========================================================= */

  const goPrevious = () => {
    if (!canGoPrevious) {
      return;
    }

    setSlideDirection("right");

    setVisibleStart(
      (current) =>
        Math.max(
          0,
          current - 1
        )
    );
  };

  /* =========================================================
     NEXT COMPLETED POSTERS
  ========================================================= */

  const goNextCompleted = () => {
    if (!canGoNextCompleted) {
      return;
    }

    setCompletedStart(
      (current) => {
        const next =
          current + 3;

        const maximumStart =
          Math.max(
            0,
            completedPosterCount - 4
          );

        return Math.min(
          next,
          maximumStart
        );
      }
    );
  };

  /* =========================================================
     PREVIOUS COMPLETED POSTERS
  ========================================================= */

  const goPreviousCompleted = () => {
    if (!canGoPreviousCompleted) {
      return;
    }

    setCompletedStart(
      (current) =>
        Math.max(
          0,
          current - 3
        )
    );
  };

  /* =========================================================
     OPEN EVENT
  ========================================================= */

  const openEvent = (
    event: EventItem
  ) => {
    setSelectedEvent(event);

    // Start every event with all accordions CLOSED.
    setOpenDetailSections([]);
  };

  /* =========================================================
     CLOSE EVENT
  ========================================================= */

  const closeEvent = () => {
    setSelectedEvent(null);
    setOpenDetailSections([]);
  };

  /* =========================================================
     TOGGLE ONE DETAIL ACCORDION
  ========================================================= */

  const toggleDetailSection = (
    sectionId: string
  ) => {
    setOpenDetailSections((current) =>
      current.includes(sectionId)
        ? current.filter(
            (id) => id !== sectionId
          )
        : [...current, sectionId]
    );
  };

  /* =========================================================
     LOCK BODY SCROLL
  ========================================================= */

  useEffect(() => {
    if (!selectedEvent) {
      document.body.style.overflow =
        "";

      return;
    }

    document.body.style.overflow =
      "hidden";

    return () => {
      document.body.style.overflow =
        "";
    };
  }, [selectedEvent]);

  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-black">
        <div className="mx-auto grid min-h-[560px] max-w-[1500px] grid-cols-1 lg:grid-cols-[42%_58%]">
          {/* LEFT */}

          <div className="relative z-10 flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-12">
            <div className="mb-5">
              <span className="text-[11px] font-black uppercase tracking-[0.16em] text-white">
                WE ARE HYVESPORTS
              </span>
            </div>

            <h1 className="max-w-[600px] text-[48px] font-black uppercase leading-[0.86] tracking-[-0.05em] text-white sm:text-[60px] lg:text-[68px]">
              OUR{" "}
              <span className="text-[#FFD400]">
                EVENTS
              </span>
            </h1>

            <p className="mt-6 max-w-[570px] text-[15px] leading-7 text-white">
             From mass-participation races to multisport competitions and emerging sports, we create sporting experiences that bring people together.

            </p>

            <div className="mt-7">
              <Link
                href="#events"
                className="inline-flex bg-white px-7 py-4 text-[11px] font-black uppercase text-black transition-all hover:bg-[#FFD400]"
              >
                EXPLORE EVENTS

                <span className="ml-5 text-[#D4AF00]">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* RIGHT */}

          <div className="relative min-h-[420px] overflow-hidden bg-[#111] lg:min-h-[560px]">
            <img
              src="/images/running-banner.png"
              alt="Runners participating in a race"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/35" />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,212,0,0.12),transparent_45%)]" />
          </div>
        </div>
      </section>

      {/* =====================================================
          EVENTS
      ===================================================== */}

      <section
        id="events"
        className="relative overflow-hidden bg-[#f1f1ef] py-12 lg:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-[-120px] h-[620px] w-[260px] rotate-[18deg] bg-black/[0.05]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-[180px] h-[700px] w-[320px] -rotate-[18deg] bg-black/[0.05]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 lg:px-8">
     {/* =========================================================
    TABS
========================================================= */}

<div className="mb-8 w-full">
  <div className="grid w-full grid-cols-3 border-b border-black/10">
    {tabs.map((tab) => {
      const isActive = activeTab === tab;

      return (
        <button
          key={tab}
          type="button"
          onClick={() => {
            setActiveTab(tab);
            setVisibleStart(0);
            setCompletedStart(0);
          }}
          className={`relative flex min-h-[48px] w-full items-center justify-center px-1 text-center text-[8px] font-black uppercase leading-[1.15] tracking-[0.02em] transition-colors sm:min-h-[50px] sm:px-2 sm:text-[10px] lg:min-h-0 lg:justify-start lg:pb-3 lg:text-[12px] ${
            isActive
              ? "text-black"
              : "text-black/50 hover:text-black"
          }`}
        >
          <span>{tab}</span>

          {isActive && (
            <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#FFD400]" />
          )}
        </button>
      );
    })}
  </div>
</div>

          {/* EVENT CARDS */}

          {filteredEvents.length >
            0 && (
            <div className="relative">
              {/* DESKTOP PREVIOUS */}

              <button
                type="button"
                onClick={
                  goPrevious
                }
                disabled={
                  !canGoPrevious
                }
                aria-label="Previous events"
                className={`absolute -left-5 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-black bg-white text-xl shadow-lg transition-all lg:flex ${
                  canGoPrevious
                    ? "text-black hover:bg-[#FFD400]"
                    : "pointer-events-none opacity-20"
                }`}
              >
                ←
              </button>

              {/* MOBILE CAROUSEL */}

              <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-hidden pb-4 touch-pan-x overscroll-x-contain scrollbar-hide lg:hidden">
                {filteredEvents.map(
                  (
                    event: EventItem
                  ) => (
                    <EventCard
                      key={`mobile-${activeTab}-${event.id}`}
                      event={event}
                      selectedEvent={
                        selectedEvent
                      }
                      onOpen={
                        openEvent
                      }
                      activeTab={
                        activeTab
                      }
                      mobile
                    />
                  )
                )}
              </div>

              {/* MOBILE SWIPE HINT */}

              {filteredEvents.length >
                1 && (
                <div className="mt-2 flex items-center justify-center gap-2 lg:hidden">
                  <span className="text-[8px] font-black uppercase tracking-[0.15em] text-black/50">
                    SWIPE LEFT / RIGHT
                  </span>

                  <span className="text-[11px] text-black/50">
                    ↔
                  </span>
                </div>
              )}

              {/* DESKTOP EVENT SLIDER */}

              <div className="hidden overflow-hidden px-0 lg:block lg:px-1">
                <div
                  key={`${activeTab}-${visibleStart}`}
                  className={
                    slideDirection ===
                    "left"
                      ? "animate-events-slide-left"
                      : "animate-events-slide-right"
                  }
                >
                  <div className="grid grid-cols-4 items-stretch gap-5">
                    {visibleEvents.map(
                      (
                        event: EventItem
                      ) => (
                        <EventCard
                          key={`${activeTab}-${event.id}`}
                          event={event}
                          selectedEvent={
                            selectedEvent
                          }
                          onOpen={
                            openEvent
                          }
                          activeTab={
                            activeTab
                          }
                        />
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* DESKTOP NEXT */}

              <button
                type="button"
                onClick={goNext}
                disabled={!canGoNext}
                aria-label="Next events"
                className={`absolute -right-5 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-black bg-white text-xl shadow-lg transition-all lg:flex ${
                  canGoNext
                    ? "text-black hover:bg-[#FFD400]"
                    : "pointer-events-none opacity-20"
                }`}
              >
                →
              </button>
            </div>
          )}

         

          {/* =================================================
              COMPLETED POSTERS
          ================================================== */}

          {(activeTab ===
            "COMPLETED EVENTS" ||
            activeTab ===
              "ALL EVENTS") &&
            completedPosterCount >
              0 && (
              <section
                className={
                  activeTab ===
                  "ALL EVENTS"
                    ? "mt-16 border-t border-black/10 pt-12"
                    : "mt-12"
                }
              >
                <div className="mb-7">
                  <p className="text-[11px] font-black uppercase tracking-[0.15em]">
                    COMPLETED EVENTS
                  </p>
                </div>

                <div className="relative">
                  {/* PREVIOUS */}

                  <button
                    type="button"
                    onClick={
                      goPreviousCompleted
                    }
                    disabled={
                      !canGoPreviousCompleted
                    }
                    aria-label="Previous completed events"
                    className={`absolute -left-5 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-black bg-white text-xl shadow-lg transition-all lg:flex ${
                      canGoPreviousCompleted
                        ? "text-black hover:bg-[#FFD400]"
                        : "pointer-events-none opacity-20"
                    }`}
                  >
                    ←
                  </button>

                  {/* MOBILE COMPLETED */}

                  <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-hidden pb-4 touch-pan-x overscroll-x-contain scrollbar-hide lg:hidden">
                    {availableCompletedPosters.map(
                      (
                        image: string,
                        index: number
                      ) => (
                        <div
                          key={`mobile-completed-${image}`}
                          className="group relative flex h-[460px] w-[82vw] min-w-[82vw] max-w-[360px] shrink-0 snap-center items-center justify-center overflow-hidden bg-transparent sm:w-[48vw] sm:min-w-[48vw]"
                        >
                          <img
                            src={image}
                            alt={`Completed event ${
                              index + 1
                            }`}
                            className="block max-h-[404px] max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                          />

                          {/* SAME GRADIENT AS UPCOMING EVENT CARDS */}
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                          <span className="absolute bottom-7 left-3 z-10 bg-[#FFD400] px-3 py-1.5 text-[9px] font-black uppercase text-black">
                            COMPLETED
                          </span>
                        </div>
                      )
                    )}
                  </div>

                  {/* MOBILE SWIPE HINT */}

                  {completedPosterCount >
                    1 && (
                    <div className="mt-2 flex items-center justify-center gap-2 lg:hidden">
                      <span className="text-[8px] font-black uppercase tracking-[0.15em] text-black/50">
                        SWIPE LEFT / RIGHT
                      </span>

                      <span className="text-[11px] text-black/50">
                        ↔
                      </span>
                    </div>
                  )}

                  {/* DESKTOP COMPLETED SLIDER */}

                  <div className="hidden overflow-hidden lg:block">
                    <div
                      key={
                        completedStart
                      }
                      className="animate-completed-slide"
                    >
                      <div className="grid min-h-[460px] grid-cols-4 items-center gap-5">
                        {visibleCompletedPosters.map(
                          (
                            image: string,
                            index: number
                          ) => (
                            <div
                              key={
                                image
                              }
                              className="group relative flex h-[460px] min-w-0 items-center justify-center overflow-hidden bg-transparent"
                            >
                              <img
                                src={image}
                                alt={`Completed event ${
                                  completedStart +
                                  index +
                                  1
                                }`}
                                className="block max-h-[404px] max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                              />

                              {/* SAME GRADIENT AS UPCOMING EVENT CARDS */}
                              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                              <span className="absolute bottom-7 left-3 z-10 bg-[#FFD400] px-3 py-1.5 text-[9px] font-black uppercase text-black">
                                COMPLETED
                              </span>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  {/* NEXT */}

                  <button
                    type="button"
                    onClick={
                      goNextCompleted
                    }
                    disabled={
                      !canGoNextCompleted
                    }
                    aria-label="Next completed events"
                    className={`absolute -right-5 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-black bg-white text-xl shadow-lg transition-all lg:flex ${
                      canGoNextCompleted
                        ? "text-black hover:bg-[#FFD400]"
                        : "pointer-events-none opacity-20"
                    }`}
                  >
                    →
                  </button>
                </div>

                {/* PAGINATION */}

                {completedPosterCount >
                  4 && (
                  <div className="mt-7 hidden justify-center gap-1.5 lg:flex">
                    {Array.from(
                      {
                        length:
                          completedPageCount,
                      }
                    ).map(
                      (
                        _,
                        index: number
                      ) => {
                        const active =
                          completedCurrentPage ===
                          index;

                        return (
                          <button
                            key={
                              index
                            }
                            type="button"
                            aria-label={`Completed events page ${
                              index + 1
                            }`}
                            onClick={() => {
                              const maximumStart =
                                Math.max(
                                  0,
                                  completedPosterCount -
                                    4
                                );

                              const requestedStart =
                                index *
                                3;

                              setCompletedStart(
                                Math.min(
                                  requestedStart,
                                  maximumStart
                                )
                              );
                            }}
                            className={`h-[3px] transition-all ${
                              active
                                ? "w-7 bg-black"
                                : "w-2 bg-black/20 hover:bg-black/50"
                            }`}
                          />
                        );
                      }
                    )}
                  </div>
                )}
              </section>
            )}
        </div>
      </section>

      {/* =====================================================
          EVENT DETAILS POPUP

          IMPORTANT:
          All detail sections below are ACCORDIONS.

          The visitor only sees the SECTION HEADER first.
          Clicking the header opens that section.

          Each section is independent, so opening one does
          NOT close the others.

          To change the actual event information, edit:
          app/data/event.ts
      ===================================================== */}

      {selectedEvent && (
        <div className="fixed inset-0 z-[200]">
          {/* BACKDROP */}

          <button
            type="button"
            aria-label="Close event details"
            onClick={closeEvent}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* =================================================
              DETAIL PANEL
          ================================================= */}

          <aside className="event-detail-panel absolute right-0 top-0 h-full w-full overflow-y-auto bg-black text-white shadow-2xl sm:w-[90%] lg:w-[720px]">
            {/* =================================================
                PANEL HEADER
            ================================================= */}

            <div className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-black px-5 py-4 lg:px-7">
              <button
                type="button"
                onClick={closeEvent}
                className="text-[11px] font-black uppercase text-white transition-colors hover:text-[#FFD400]"
              >
                ← BACK TO EVENTS
              </button>

              <button
                type="button"
                onClick={closeEvent}
                aria-label="Close event details"
                className="flex h-10 w-10 items-center justify-center bg-[#FFD400] text-xl font-black text-black transition-all hover:bg-white"
              >
                ×
              </button>
            </div>

            {/* =================================================
                EVENT POSTER / HERO

                The poster stays visible.
                The INFORMATION below is what is collapsed.
            ================================================= */}

            <div className="relative bg-black">
              <div className="relative h-[280px] overflow-hidden lg:h-[360px]">
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" />

                <div className="absolute left-5 top-5 z-10 bg-black px-4 py-2 lg:left-7">
                  <span className="text-[9px] font-black uppercase tracking-[0.12em] text-[#FFD400]">
                    {selectedEvent.category}
                  </span>
                </div>

                <div className="absolute bottom-6 left-5 right-5 z-10 lg:left-7 lg:right-7">
                  <h2 className="text-3xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
                    {selectedEvent.title}
                  </h2>

                  <p className="mt-3 text-[11px] font-black uppercase text-[#FFD400]">
                    {selectedEvent.year}
                  </p>
                </div>
              </div>
            </div>

            {/* =================================================
                COUNTDOWN

                Countdown is kept outside the accordions because
                it is useful event status information.
            ================================================= */}

            {selectedEvent.targetDate &&
              selectedEvent.status === "UPCOMING" && (
                <CountdownTimer
                  targetDate={selectedEvent.targetDate}
                />
              )}

            {/* =================================================
                ACCORDION CONTENT
            ================================================= */}

            <div className="bg-black px-5 py-8 lg:px-7 lg:py-10">

              {/* =================================================
                  1. EVENT DETAILS / OVERVIEW

                  👇 EDIT THE DESCRIPTION IN app/data/event.ts
                  using the `description` field.
              ================================================= */}

              <DetailAccordion
                id="event-overview"
                title="EVENT DETAILS"
                isOpen={openDetailSections.includes(
                  "event-overview"
                )}
                onToggle={() =>
                  toggleDetailSection(
                    "event-overview"
                  )
                }
              >
                <p className="text-[15px] leading-7 text-white/80">
                  {selectedEvent.description}
                </p>
              </DetailAccordion>

              {/* =================================================
                  2. DATE & SCHEDULE

                  👇 EDIT IN app/data/event.ts:
                  month / day / year / time
              ================================================= */}

              <DetailAccordion
                id="event-date"
                title="DATE & SCHEDULE"
                isOpen={openDetailSections.includes(
                  "event-date"
                )}
                onToggle={() =>
                  toggleDetailSection(
                    "event-date"
                  )
                }
              >
                <div className="grid grid-cols-1 gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
                  <DetailInfoBox
                    label="DATE"
                    value={`${selectedEvent.month} ${selectedEvent.day}, ${selectedEvent.year}`}
                  />

                  {selectedEvent.time && (
                    <DetailInfoBox
                      label="EVENT TIME"
                      value={selectedEvent.time}
                    />
                  )}
                </div>
              </DetailAccordion>

              {/* =================================================
                  3. LOCATION

                  👇 EDIT `location` IN app/data/event.ts
              ================================================= */}

              <DetailAccordion
                id="event-location"
                title="LOCATION"
                isOpen={openDetailSections.includes(
                  "event-location"
                )}
                onToggle={() =>
                  toggleDetailSection(
                    "event-location"
                  )
                }
              >
                <DetailInfoBox
                  label="EVENT LOCATION"
                  value={selectedEvent.location}
                />
              </DetailAccordion>

              {/* =================================================
                  4. RACE DISTANCE / CATEGORIES

                  👇 EDIT `distance` IN app/data/event.ts
              ================================================= */}

              <DetailAccordion
                id="event-distance"
                title="RACE DISTANCES"
                isOpen={openDetailSections.includes(
                  "event-distance"
                )}
                onToggle={() =>
                  toggleDetailSection(
                    "event-distance"
                  )
                }
              >
                <DetailInfoBox
                  label="DISTANCE / CATEGORY"
                  value={selectedEvent.distance}
                />
              </DetailAccordion>

              {/* =================================================
                  5. EVENT CATEGORY

                  👇 EDIT `category` IN app/data/event.ts
              ================================================= */}

              <DetailAccordion
                id="event-category"
                title="SPORT / CATEGORY"
                isOpen={openDetailSections.includes(
                  "event-category"
                )}
                onToggle={() =>
                  toggleDetailSection(
                    "event-category"
                  )
                }
              >
                <DetailInfoBox
                  label="CATEGORY"
                  value={selectedEvent.category}
                />
              </DetailAccordion>

              {/* =================================================
                  6. EVENT INFORMATION

                  👇 EDIT `highlights` IN app/data/event.ts

                  Example:

                  highlights: [
                    "October 11, 2026",
                    "ICA 90th Year Celebration",
                    "5K — ₱950",
                    "3K — ₱950",
                    "1K — ₱950",
                    "500M — ₱950",
                  ],
              ================================================= */}

              {selectedEvent.highlights &&
                selectedEvent.highlights.length > 0 && (
                  <DetailAccordion
                    id="event-information"
                    title="EVENT INFORMATION"
                    isOpen={openDetailSections.includes(
                      "event-information"
                    )}
                    onToggle={() =>
                      toggleDetailSection(
                        "event-information"
                      )
                    }
                  >
                    <div className="grid grid-cols-1 border-l border-t border-white/15 sm:grid-cols-2">
                      {selectedEvent.highlights.map(
                        (
                          item: string,
                          index: number
                        ) => (
                          <div
                            key={`${item}-${index}`}
                            className="border-b border-r border-white/15 p-4"
                          >
                            <div className="flex items-start gap-3">
                              <span className="mt-1 text-[#FFD400]">
                                +
                              </span>

                              <p className="text-[12px] font-black uppercase leading-5 text-white">
                                {item}
                              </p>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </DetailAccordion>
                )}

              {/* =================================================
                  7. CUSTOM / EXTRA INFORMATION

                  👇 EDIT THESE IN app/data/event.ts:
                  extraTitle
                  extraText

                  Example:
                  extraTitle: "REGISTRATION"
                  extraText: "Registration is open..."
              ================================================= */}

              {selectedEvent.extraTitle &&
                selectedEvent.extraText && (
                  <DetailAccordion
                    id="event-extra"
                    title={selectedEvent.extraTitle}
                    isOpen={openDetailSections.includes(
                      "event-extra"
                    )}
                    onToggle={() =>
                      toggleDetailSection(
                        "event-extra"
                      )
                    }
                  >
                    <p className="text-[15px] leading-7 text-white/80">
                      {selectedEvent.extraText}
                    </p>
                  </DetailAccordion>
                )}

              {/* =================================================
                  8. VIDEO

                  👇 EDIT `youtubeUrl` IN app/data/event.ts

                  Example:
                  youtubeUrl:
                    "https://www.youtube.com/embed/VIDEO_ID"
              ================================================= */}

              {selectedEvent.youtubeUrl && (
                <DetailAccordion
                  id="event-video"
                  title="VIDEO"
                  isOpen={openDetailSections.includes(
                    "event-video"
                  )}
                  onToggle={() =>
                    toggleDetailSection(
                      "event-video"
                    )
                  }
                >
                  <div className="relative aspect-video overflow-hidden border border-white/15 bg-black">
                    <iframe
                      src={selectedEvent.youtubeUrl}
                      title={`${selectedEvent.title} video`}
                      className="absolute inset-0 h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                </DetailAccordion>
              )}

              {/* =================================================
                  9. EVENT MATERIALS / GALLERY

                  👇 EDIT `gallery` IN app/data/event.ts

                  Example:
                  gallery: [
                    "/images/ICA1.png",
                    "/images/ICA2.png",
                  ]
              ================================================= */}

              {selectedEvent.gallery &&
                selectedEvent.gallery.length > 0 && (
                  <DetailAccordion
                    id="event-materials"
                    title="EVENT MATERIALS"
                    isOpen={openDetailSections.includes(
                      "event-materials"
                    )}
                    onToggle={() =>
                      toggleDetailSection(
                        "event-materials"
                      )
                    }
                  >
                    <div className="space-y-4">
                      {selectedEvent.gallery.map(
                        (
                          image: string,
                          index: number
                        ) => (
                          <div
                            key={`${image}-${index}`}
                            className="overflow-hidden border border-white/15 bg-[#111]"
                          >
                            <img
                              src={image}
                              alt={`${selectedEvent.title} material ${index + 1}`}
                              className="h-auto w-full object-contain"
                            />
                          </div>
                        )
                      )}
                    </div>
                  </DetailAccordion>
                )}

              {/* =================================================
                  10. REGISTRATION

                  👇 EDIT THESE IN app/data/event.ts:
                  registerUrl
                  websiteUrl
              ================================================= */}

              {(selectedEvent.registerUrl ||
                selectedEvent.websiteUrl) && (
                <DetailAccordion
                  id="event-registration"
                  title="REGISTRATION"
                  isOpen={openDetailSections.includes(
                    "event-registration"
                  )}
                  onToggle={() =>
                    toggleDetailSection(
                      "event-registration"
                    )
                  }
                >
                  <div className="space-y-3">
                    {selectedEvent.registerUrl && (
                      <a
                        href={selectedEvent.registerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center bg-[#FFD400] px-6 py-5 text-[11px] font-black uppercase text-black transition-all hover:bg-white"
                      >
                        REGISTER NOW

                        <span className="ml-4">
                          →
                        </span>
                      </a>
                    )}

                    {selectedEvent.websiteUrl && (
                      <a
                        href={selectedEvent.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center border border-white/40 bg-transparent px-6 py-5 text-[11px] font-black uppercase text-white transition-all hover:border-[#FFD400] hover:bg-[#FFD400] hover:text-black"
                      >
                        VISIT OFFICIAL WEBSITE

                        <span className="ml-4 text-[#FFD400]">
                          →
                        </span>
                      </a>
                    )}
                  </div>
                </DetailAccordion>
              )}

              {/* BACK BUTTON */}

              <button
                type="button"
                onClick={closeEvent}
                className="mt-6 w-full border border-white/30 px-6 py-4 text-[11px] font-black uppercase text-white transition-all hover:border-white hover:bg-white hover:text-black"
              >
                ← BACK TO ALL EVENTS
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* =====================================================
          ANIMATIONS
      ===================================================== */}

      <style jsx global>{`
        @keyframes eventsSlideLeft {
          0% {
            opacity: 0;
            transform: translateX(45px);
          }

          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes eventsSlideRight {
          0% {
            opacity: 0;
            transform: translateX(-45px);
          }

          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes completedSlide {
          0% {
            opacity: 0;
            transform: translateX(35px);
          }

          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes eventDetailEnter {
          0% {
            opacity: 0;
            transform: translateX(100%);
          }

          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-events-slide-left {
          animation: eventsSlideLeft 0.45s
            cubic-bezier(0.22, 1, 0.36, 1)
            both;
        }

        .animate-events-slide-right {
          animation: eventsSlideRight 0.45s
            cubic-bezier(0.22, 1, 0.36, 1)
            both;
        }

        .animate-completed-slide {
          animation: completedSlide 0.45s
            cubic-bezier(0.22, 1, 0.36, 1)
            both;
        }

        .event-detail-panel {
          animation: eventDetailEnter 0.45s
            cubic-bezier(0.22, 1, 0.36, 1)
            both;
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        @media (max-width: 1023px) {
          .touch-pan-x {
            touch-action: pan-x;
          }

          .touch-pan-x > * {
            -webkit-user-select: none;
            user-select: none;
          }
        }
      `}</style>
    </main>
  );
}