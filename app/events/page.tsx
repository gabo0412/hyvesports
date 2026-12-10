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

import {
  getUpcomingEvents,
  getCompletedEvents,
  type EventItem,
} from "../data/event";

/* =========================================================
   SETTINGS
========================================================= */

const SLIDE_DURATION = 900;
const SECTION_COUNT = 3;

// Lower number = faster completed events carousel.
const COMPLETED_SECONDS_PER_POSTER = 4;

/* =========================================================
   COMPLETED EVENT CATEGORIES
========================================================= */

type EventGroupFilter =
  | "ALL"
  | "LEAGUES_TOURNAMENTS"
  | "MASS_PARTICIPATION_RACES"
  | "COMMUNITY_SOCIALS";

type PosterGroup = Exclude<EventGroupFilter, "ALL">;

const COMPLETED_EVENT_FILTERS: {
  value: EventGroupFilter;
  label: string;
}[] = [
  {
    value: "ALL",
    label: "ALL EVENTS",
  },
  {
    value: "LEAGUES_TOURNAMENTS",
    label: "LEAGUES & TOURNAMENTS",
  },
  {
    value: "MASS_PARTICIPATION_RACES",
    label: "MASS PARTICIPATION RACES",
  },
  {
    value: "COMMUNITY_SOCIALS",
    label: "COMMUNITY & SOCIALS",
  },
];

/* =========================================================
   COMPLETED POSTER CATEGORY MAPPING

   Updated classifications:
   C8  = Races
   C13 = Races
   C15 = League
   C21 = League
   C34 = League
========================================================= */

const COMPLETED_POSTER_GROUPS: Record<number, PosterGroup> = {
  1: "MASS_PARTICIPATION_RACES",
  2: "LEAGUES_TOURNAMENTS",
  3: "COMMUNITY_SOCIALS",
  4: "LEAGUES_TOURNAMENTS",
  5: "MASS_PARTICIPATION_RACES",
  6: "LEAGUES_TOURNAMENTS",
  7: "MASS_PARTICIPATION_RACES",
  8: "MASS_PARTICIPATION_RACES",
  9: "MASS_PARTICIPATION_RACES",
  10: "MASS_PARTICIPATION_RACES",
  11: "LEAGUES_TOURNAMENTS",
  12: "LEAGUES_TOURNAMENTS",
  13: "MASS_PARTICIPATION_RACES",
  14: "MASS_PARTICIPATION_RACES",
  15: "LEAGUES_TOURNAMENTS",
  16: "MASS_PARTICIPATION_RACES",
  17: "MASS_PARTICIPATION_RACES",
  18: "MASS_PARTICIPATION_RACES",
  19: "MASS_PARTICIPATION_RACES",
  20: "MASS_PARTICIPATION_RACES",
  21: "LEAGUES_TOURNAMENTS",
  22: "LEAGUES_TOURNAMENTS",
  23: "MASS_PARTICIPATION_RACES",
  24: "MASS_PARTICIPATION_RACES",
  25: "MASS_PARTICIPATION_RACES",
  26: "MASS_PARTICIPATION_RACES",
  27: "MASS_PARTICIPATION_RACES",
  29: "MASS_PARTICIPATION_RACES",
  30: "LEAGUES_TOURNAMENTS",
  31: "MASS_PARTICIPATION_RACES",
  32: "MASS_PARTICIPATION_RACES",
  33: "MASS_PARTICIPATION_RACES",
  34: "LEAGUES_TOURNAMENTS",
  35: "MASS_PARTICIPATION_RACES",
  36: "LEAGUES_TOURNAMENTS",
  38: "MASS_PARTICIPATION_RACES",
  40: "MASS_PARTICIPATION_RACES",
  41: "MASS_PARTICIPATION_RACES",
};

/* =========================================================
   ADDITIONAL COMPLETED POSTER CATEGORIES
========================================================= */

const EXTRA_COMPLETED_POSTER_GROUPS: Record<
  string,
  PosterGroup
> = {
  "AWR ASIA LOTUS.png": "LEAGUES_TOURNAMENTS",
  "CYCLING.png": "LEAGUES_TOURNAMENTS",
  "DANCE.png": "LEAGUES_TOURNAMENTS",
  "HYBRID GAMES.png": "LEAGUES_TOURNAMENTS",
  "OCR.png": "LEAGUES_TOURNAMENTS",
  "PADEL.jpg": "LEAGUES_TOURNAMENTS",
  "PICKLEBALL.png": "LEAGUES_TOURNAMENTS",
  "SWIM.png": "LEAGUES_TOURNAMENTS",
  "TRACK AND FIELD.jpg": "LEAGUES_TOURNAMENTS",
  "YOGA CEBU.png": "LEAGUES_TOURNAMENTS",
  "YOGA.png": "LEAGUES_TOURNAMENTS",

  "HyveSportsCafe.jpg": "COMMUNITY_SOCIALS",
};

/* =========================================================
   COMPLETED EVENT POSTERS

   Existing C-numbered posters:
   Highest number to lowest number.

   Additional posters are included below.
========================================================= */

const COMPLETED_POSTERS = [
  "/images/events/C41 Garmin2026.png",
  "/images/events/C40 34thYakult.jpeg",
  "/images/events/C38 Electric 2026.jpeg",
  "/images/events/C36 MFL2026.jpeg",
  "/images/events/C35 JCI 2026.jpg",
  "/images/events/C34 Arcovia.jpeg",
  "/images/events/C33 AWR-Shine.jpeg",
  "/images/events/C32 TMR.jpeg",
  "/images/events/C31 Watsons.jpeg",
  "/images/events/C30 ChristmasCup.jpeg",
  "/images/events/C29 BackToThe80s.jpeg",
  "/images/events/C27 ChowFunRun.jpeg",
  "/images/events/C26 Aviation.jpeg",
  "/images/events/C25 RaceForLife.jpeg",
  "/images/events/C24 ElectricRev.jpeg",
  "/images/events/C23 ColorfestClark.jpeg",
  "/images/events/C22 CarnivalCup.jpeg",
  "/images/events/C21 Supernova.jpeg",
  "/images/events/C20 AWR-Year3.jpeg",
  "/images/events/C19 Carnival2025.jpeg",
  "/images/events/C18 Garmin2024.jpeg",
  "/images/events/C17 32ndYakult.jpeg",
  "/images/events/C16 Dunkin.jpeg",
  "/images/events/C15 ElectricFlagFestival.jpeg",
  "/images/events/C14 ElectricNightRunRecharged.jpeg",
  "/images/events/C13 WomenIntech.jpeg",
  "/images/events/C12 Legends3x3.jpeg",
  "/images/events/C11 MFL-MultiSport.jpeg",
  "/images/events/C10 JCI-Electric.jpeg",
  "/images/events/C9 AWR-2024.jpeg",
  "/images/events/C8 IhawTastic.jpeg",
  "/images/events/C7 ElectricNightRun2023.jpeg",
  "/images/events/C6 Santa Bowl.jpeg",
  "/images/events/C5 31stYakult.jpeg",
  "/images/events/C4PhilippineFlagFootBall.jpeg",
  "/images/events/C3 IWantToBeHere.jpeg",
  "/images/events/C2MFLQuali.jpeg",
  "/images/events/C1 ColorRun.jpeg",

  // ADDITIONAL LEAGUES & TOURNAMENTS

  "/images/events/AWR ASIA LOTUS.png",
  "/images/sports/CYCLING.png",
  "/images/sports/DANCE.png",
  "/images/sports/HYBRID GAMES.png",
  "/images/sports/OCR.png",
  "/images/sports/PADEL.jpg",
  "/images/sports/PICKLEBALL.png",
  "/images/sports/SWIM.png",
  "/images/sports/TRACK AND FIELD.jpg",
  "/images/sports/YOGA CEBU.png",
  "/images/sports/YOGA.png",

  // COMMUNITY & SOCIALS

  "/images/events/HyveSportsCafe.jpg",
];

/* =========================================================
   TYPES
========================================================= */

type CountdownValue = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

type CompletedPoster = {
  id: string;
  image: string;
  title: string;
  group: PosterGroup;
  event?: EventItem;
};

/* =========================================================
   COUNTDOWN
========================================================= */

function calculateCountdown(
  targetDate: string
): CountdownValue {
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
  const [timeLeft, setTimeLeft] =
    useState<CountdownValue>({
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
    <div className="shrink-0 bg-black px-2 py-1.5 text-white">
      <p className="mb-1 text-center text-[9px] font-black uppercase tracking-[0.1em] text-[#FFD400]">
        EVENT STARTS IN
      </p>

      <div className="grid grid-cols-4 gap-1">
        {values.map((item) => (
          <div
            key={item.label}
            className="border border-white/20 bg-[#111] px-1 py-1 text-center"
          >
            <p className="text-[16px] font-black leading-none">
              {String(item.value).padStart(2, "0")}
            </p>

            <p className="mt-1 text-[7px] font-bold text-white/70">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   UPCOMING EVENT CARD
========================================================= */

function EventCard({
  event,
  onOpen,
}: {
  event: EventItem;
  onOpen: (event: EventItem) => void;
}) {
  return (
    <article className="events-event-card group flex min-h-0 min-w-0 flex-col overflow-hidden border border-black/10 bg-white">
      <div className="events-card-image relative aspect-[1080/1120] w-full shrink-0 overflow-hidden bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={event.image}
          alt={event.title}
          loading="lazy"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />

        <h3 className="absolute bottom-3 left-3 right-3 z-10 line-clamp-2 text-[clamp(13px,1.1vw,19px)] font-black uppercase leading-[0.98] text-white">
          {event.title}
        </h3>
      </div>

      {event.targetDate && (
        <CountdownTimer targetDate={event.targetDate} />
      )}

      <div className="flex min-h-0 shrink-0 flex-col bg-white px-3 py-2">
        <div className="flex min-h-[49px] gap-3 border-b border-black/10 pb-2">
          <div className="flex w-[44px] shrink-0 flex-col items-center justify-center border border-black/20 px-1">
            <span className="text-[8px] font-black uppercase">
              {event.month}
            </span>

            <span className="text-[18px] font-black leading-none">
              {event.day}
            </span>

            <span className="text-[8px] font-black">
              {event.year}
            </span>
          </div>

          <div className="min-w-0">
            <p className="line-clamp-2 text-[10px] font-black uppercase leading-4">
              {event.location}
            </p>

            <p className="mt-1 line-clamp-1 text-[9px] font-black uppercase">
              {event.distance}
            </p>
          </div>
        </div>

        <p className="mt-2 line-clamp-1 text-[11px] font-black uppercase">
          {event.title}
        </p>

        <button
          type="button"
          onClick={() => onOpen(event)}
          className="mt-2 flex h-[34px] w-full items-center justify-center border border-black bg-white text-[10px] font-black uppercase transition-colors hover:bg-black hover:text-white"
        >
          VIEW DETAILS
        </button>
      </div>
    </article>
  );
}

/* =========================================================
   UPCOMING EVENTS

   STATIONARY — NO AUTOMATIC MOVEMENT
========================================================= */

function UpcomingCarousel({
  events,
  onOpen,
}: {
  events: EventItem[];
  onOpen: (event: EventItem) => void;
}) {
  if (events.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-black/60">
        No upcoming events at the moment.
      </div>
    );
  }

  return (
    <div className="events-upcoming-carousel w-full overflow-hidden">
      {/* MOBILE: MANUAL HORIZONTAL SWIPE */}

      <div className="events-mobile-carousel flex gap-4 overflow-x-auto px-5 pb-4 lg:hidden">
        {events.map((event) => (
          <div
            key={`mobile-${event.id}`}
            className="w-[82%] max-w-[350px] shrink-0"
          >
            <EventCard event={event} onOpen={onOpen} />
          </div>
        ))}
      </div>

      {/* DESKTOP: STATIONARY CARDS */}

      <div className="mx-auto hidden w-full max-w-[1450px] px-8 lg:block">
        <div className="grid grid-cols-4 gap-5">
          {events.slice(0, 4).map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onOpen={onOpen}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   COMPLETED EVENTS CONTINUOUS CAROUSEL
========================================================= */

function CompletedCarousel({
  posters,
  onOpen,
}: {
  posters: CompletedPoster[];
  onOpen: (event: EventItem) => void;
}) {
  if (posters.length === 0) {
    return (
      <p className="py-12 text-center text-sm">
        No completed events available.
      </p>
    );
  }

  /*
    Repeat smaller categories to fill the carousel.

    This prevents Community & Socials from having
    a large empty space between the posters.
  */

  const minimumPosters = 8;

  const repeatCount = Math.max(
    1,
    Math.ceil(minimumPosters / posters.length)
  );

  const basePosters = Array.from(
    { length: repeatCount },
    () => posters
  ).flat();

  const duration =
    basePosters.length * COMPLETED_SECONDS_PER_POSTER;

  return (
    <div className="w-full overflow-hidden">
      <div
        className="events-completed-track flex w-max"
        style={
          {
            "--completed-duration": `${duration}s`,
          } as CSSProperties
        }
      >
        {[...basePosters, ...basePosters].map(
          (poster, index) => {
            const posterContent = (
              <div className="group relative flex h-[300px] items-center justify-center overflow-hidden bg-[#e8e8e8] lg:h-[min(50dvh,440px)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={poster.image}
                  alt={poster.title}
                  loading="lazy"
                  draggable={false}
                  className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                <span className="absolute bottom-4 left-4 bg-[#FFD400] px-3 py-2 text-[9px] font-black uppercase text-black">
                  COMPLETED
                </span>
              </div>
            );

            return (
              <div
                key={`${poster.id}-${index}`}
                className="w-[260px] shrink-0 px-2 sm:w-[310px] lg:w-[clamp(260px,25vw,370px)]"
                aria-hidden={index >= basePosters.length}
              >
                {poster.event ? (
                  <button
                    type="button"
                    tabIndex={
                      index >= basePosters.length
                        ? -1
                        : 0
                    }
                    onClick={() => {
                      if (poster.event) {
                        onOpen(poster.event);
                      }
                    }}
                    className="block w-full text-left"
                  >
                    {posterContent}
                  </button>
                ) : (
                  posterContent
                )}
              </div>
            );
          }
        )}
      </div>
    </div>
  );
}

/* =========================================================
   DETAILS ACCORDION
========================================================= */

function DetailAccordion({
  title,
  children,
  flush = false,
}: {
  title: string;
  children: ReactNode;
  flush?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/15">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-[12px] font-black uppercase">
          {title}
        </span>

        <span className="text-xl font-black">
          {open ? "−" : "+"}
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ${
          open
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div
          className={`min-h-0 ${
            open && flush
              ? "detail-accordion-content"
              : "overflow-hidden"
          }`}
        >
          <div className="pb-6">{children}</div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   EVENT GALLERY
========================================================= */

function EventGallery({
  event,
}: {
  event: EventItem;
}) {
  const [previewIndex, setPreviewIndex] =
    useState<number | null>(null);

  const gallery = useMemo(
    () =>
      event.gallery && event.gallery.length > 0
        ? event.gallery
        : [event.image],
    [event.gallery, event.image]
  );

  useEffect(() => {
    if (previewIndex === null) return;

    const handleKeyDown = (
      keyboardEvent: KeyboardEvent
    ) => {
      if (keyboardEvent.key === "Escape") {
        keyboardEvent.stopImmediatePropagation();
        setPreviewIndex(null);
      }

      if (keyboardEvent.key === "ArrowRight") {
        setPreviewIndex((current) =>
          current === null
            ? null
            : (current + 1) % gallery.length
        );
      }

      if (keyboardEvent.key === "ArrowLeft") {
        setPreviewIndex((current) =>
          current === null
            ? null
            : (current - 1 + gallery.length) %
              gallery.length
        );
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown,
      true
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown,
        true
      );
    };
  }, [previewIndex, gallery.length]);

  return (
    <>
      <div className="events-gallery-grid -mb-6 grid grid-cols-1 gap-0">
        {gallery.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setPreviewIndex(index)}
            className="block w-full overflow-hidden border-0 bg-transparent p-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt={`${event.title} gallery ${index + 1}`}
              loading="lazy"
              className="block h-auto w-full object-contain"
            />
          </button>
        ))}
      </div>

      {previewIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Event image preview"
          className="fixed inset-0 z-[400] flex items-center justify-center bg-black/95 p-0"
        >
          <button
            type="button"
            onClick={() => setPreviewIndex(null)}
            aria-label="Close preview"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center border border-white/30 text-2xl"
          >
            ×
          </button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={gallery[previewIndex]}
            alt={`${event.title} preview`}
            className="max-h-[82vh] max-w-full object-contain"
          />

          <div className="absolute bottom-6 flex items-center gap-5">
            <button
              type="button"
              onClick={() =>
                setPreviewIndex(
                  (previewIndex - 1 + gallery.length) %
                    gallery.length
                )
              }
              className="border border-white/30 px-4 py-2 text-[11px] font-black"
            >
              PREV
            </button>

            <span className="text-[11px] font-black">
              {previewIndex + 1} / {gallery.length}
            </span>

            <button
              type="button"
              onClick={() =>
                setPreviewIndex(
                  (previewIndex + 1) % gallery.length
                )
              }
              className="border border-white/30 px-4 py-2 text-[11px] font-black"
            >
              NEXT
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/* =========================================================
   EVENT DETAILS PANEL
========================================================= */

function EventDetails({
  event,
  onClose,
  isCompleted,
}: {
  event: EventItem;
  onClose: () => void;
  isCompleted: boolean;
}) {
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (
      keyboardEvent: KeyboardEvent
    ) => {
      if (keyboardEvent.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    panelRef.current?.focus();

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [onClose]);

  const isAlagaRun = event.id === 12;

  const canRegister =
    !isCompleted && Boolean(event.registerUrl);

  return (
    <div className="fixed inset-0 z-[200]">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close event details"
        className="absolute inset-0 bg-black/80 backdrop-blur-[5px]"
      />

      <aside
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={`${event.title} details`}
        className="events-detail-panel absolute right-0 top-0 flex h-full w-full flex-col overflow-hidden bg-[#0b0b0b] text-white shadow-2xl sm:w-[90%] lg:w-[min(760px,56vw)]"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-white/15 bg-black px-5 py-4 lg:px-8">
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] font-black uppercase"
          >
            BACK TO EVENTS
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close event details"
            className="flex h-10 w-10 items-center justify-center border border-white/20 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="relative h-[280px] overflow-hidden bg-black sm:h-[350px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={event.image}
              alt={event.title}
              className="absolute inset-0 h-full w-full object-contain"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

            <div className="absolute left-5 top-5 flex gap-2">
              <span className="bg-[#FFD400] px-3 py-2 text-[9px] font-black text-black">
                {isCompleted ? "COMPLETED" : "UPCOMING"}
              </span>

              <span className="border border-white/30 bg-black/70 px-3 py-2 text-[9px] font-black">
                {event.category}
              </span>
            </div>

            <h2 className="absolute bottom-6 left-5 right-5 text-[31px] font-black uppercase leading-[0.95] sm:text-[43px]">
              {event.title}
            </h2>
          </div>

          {!isCompleted && event.targetDate && (
            <CountdownTimer
              targetDate={event.targetDate}
            />
          )}

          <div className="px-5 pb-10 pt-7 lg:px-8">
            <p className="text-[10px] font-black uppercase tracking-[0.15em] text-[#FFD400]">
              EVENT OVERVIEW
            </p>

            <h3 className="mt-2 text-[23px] font-black uppercase">
              EVERYTHING YOU NEED TO KNOW
            </h3>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                {
                  label: "EVENT DATE",
                  value: `${event.month} ${event.day}, ${event.year}`,
                },
                {
                  label: "LOCATION",
                  value: event.location,
                },
                {
                  label: "DISTANCE",
                  value: event.distance,
                },
                {
                  label: "CATEGORY",
                  value: event.category,
                },
                ...(event.time
                  ? [
                      {
                        label: "EVENT TIME",
                        value: event.time,
                      },
                    ]
                  : []),
              ].map((item) => (
        <div
                  key={item.label}
                  className="border border-white/10 bg-[#171717] p-4"
                >
                  <p className="text-[9px] font-black uppercase text-white/50">
                    {item.label}
                  </p>

                  <p className="mt-3 text-[12px] font-black uppercase leading-5">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {isAlagaRun && !isCompleted && (
              <div className="mt-5 border border-[#FFD400]/50 bg-[#FFD400]/10 p-4">
                <p className="text-[12px] font-black text-[#FFD400]">
                  ACCESS CODE REQUIRED
                </p>

                <p className="mt-2 text-[12px] leading-6 text-white/80">
                  Registration requires a Unique
                  Redemption Code (URC). Complete a
                  qualifying purchase of participating
                  Unilab products through Watsons
                  Click &amp; Collect and wait for your
                  access code before registering.
                </p>
              </div>
            )}

            {canRegister && (
              <a
                href={event.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-full items-center justify-center bg-[#FFD400] px-5 py-4 text-[12px] font-black uppercase text-black hover:bg-white"
              >
                {isAlagaRun
                  ? "REGISTER WITH ACCESS CODE"
                  : "REGISTER FOR THIS EVENT"}
              </a>
            )}

            <div className="mt-8">
              <p className="mb-3 text-[10px] font-black uppercase tracking-[0.15em] text-[#FFD400]">
                ABOUT THE EVENT
              </p>

              <p className="text-[14px] leading-7 text-white/80">
                {event.description}
              </p>
            </div>

            <div className="mt-8 border-t border-white/15">
              {event.raceDetails &&
                event.raceDetails.length > 0 && (
                  <DetailAccordion
                    title={
                      isAlagaRun
                        ? "RACE CATEGORIES"
                        : "RACE CATEGORIES & FEES"
                    }
                  >
                    <div className="space-y-3">
                      {event.raceDetails.map(
                        (race, index) => (
                          <div
                            key={`${race.distance}-${index}`}
                            className="border border-white/15 bg-[#151515] p-4"
                          >
                            <div className="flex justify-between gap-3">
                              <span className="text-[15px] font-black">
                                {race.distance}
                              </span>

                              {!isAlagaRun &&
                                race.fee && (
                                  <span className="text-[15px] font-black">
                                    {race.fee}
                                  </span>
                                )}
                            </div>

                            <p className="mt-3 text-[13px] text-white/80">
                              {race.description}
                            </p>

                            <p className="mt-2 text-[12px] leading-6 text-white/60">
                              {race.inclusions}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                  </DetailAccordion>
                )}

              {event.highlights &&
                event.highlights.length > 0 && (
                  <DetailAccordion title="EVENT HIGHLIGHTS">
                    <div className="grid gap-2 sm:grid-cols-2">
                      {event.highlights.map(
                        (item, index) => (
                          <div
                            key={`${item}-${index}`}
                            className="border border-white/10 bg-[#151515] p-4 text-[12px] font-black uppercase"
                          >
                            {item}
                          </div>
                        )
                      )}
                    </div>
                  </DetailAccordion>
                )}

              {isAlagaRun && event.faqs && (
                <DetailAccordion title="FREQUENTLY ASKED QUESTIONS">
                  <div className="divide-y divide-white/15">
                    {event.faqs.map((faq, index) => (
                      <details key={faq.question} className="py-4 first:pt-0 last:pb-0">
                        <summary className="cursor-pointer list-none pr-6 text-[13px] font-black leading-6 marker:hidden">
                          <span className="mr-2 text-[#FFD400]">{String(index + 1).padStart(2, "0")}</span>
                          {faq.question}
                        </summary>
                        <p className="mt-3 pl-8 text-[13px] leading-6 text-white/70">{faq.answer}</p>
                      </details>
                    ))}
                  </div>
                </DetailAccordion>
              )}

              {event.extraTitle &&
                event.extraText && (
                  <DetailAccordion
                    title={event.extraTitle}
                  >
                    <p className="text-[14px] leading-7 text-white/75">
                      {event.extraText}
                    </p>
                  </DetailAccordion>
                )}

              <DetailAccordion title="RACE KITS & EVENT GALLERY" flush>
                <EventGallery event={event} />
              </DetailAccordion>

              {event.youtubeUrl && (
                <DetailAccordion title="EVENT VIDEO">
                  <div className="aspect-video overflow-hidden">
                    <iframe
                      src={event.youtubeUrl}
                      title={`${event.title} video`}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                </DetailAccordion>
              )}

              {(event.websiteUrl ||
                event.appUrl) && (
                <DetailAccordion title="OFFICIAL EVENT LINKS">
                  <div className="space-y-3">
                    {event.websiteUrl && (
                      <a
                        href={event.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block border border-white/30 px-5 py-4 text-center text-[11px] font-black uppercase hover:bg-white hover:text-black"
                      >
                        OFFICIAL WEBSITE
                      </a>
                    )}

                    {event.appUrl && (
                      <a
                        href={event.appUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block border border-white/30 px-5 py-4 text-center text-[11px] font-black uppercase hover:bg-white hover:text-black"
                      >
                        EVENT APP
                      </a>
                    )}
                  </div>
                </DetailAccordion>
              )}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 gap-3 border-t border-white/15 bg-black px-5 py-4 lg:px-8">
          <button
            type="button"
            onClick={onClose}
            className="flex h-12 flex-1 items-center justify-center border border-white/30 text-[11px] font-black"
          >
            BACK TO EVENTS
          </button>

          {canRegister && (
            <a
              href={event.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 flex-1 items-center justify-center bg-[#FFD400] px-3 text-center text-[11px] font-black text-black"
            >
              {isAlagaRun
                ? "USE ACCESS CODE"
                : "REGISTER NOW"}
            </a>
          )}
        </div>
      </aside>
    </div>
  );
}

/* =========================================================
   MAIN EVENTS PAGE
========================================================= */

export default function EventsPage() {
  const [activeSection, setActiveSection] =
    useState(0);

  const activeSectionRef = useRef(0);
  const scrollLockRef = useRef(false);
  const wheelAccumulationRef = useRef(0);

  const wheelResetRef = useRef<number | null>(
    null
  );

  const unlockRef = useRef<number | null>(
    null
  );

  const [selectedEvent, setSelectedEvent] =
    useState<EventItem | null>(null);

  const selectedEventRef =
    useRef<EventItem | null>(null);

  const [currentTime, setCurrentTime] =
    useState<number | null>(null);

  const [
    availableCompletedPosters,
    setAvailableCompletedPosters,
  ] = useState<string[]>([]);

  const [completedFilter, setCompletedFilter] =
    useState<EventGroupFilter>("ALL");

  /* =======================================================
     LIVE EVENT DATES
  ======================================================= */

  useEffect(() => {
    const update = () => setCurrentTime(Date.now());

    update();

    const interval = window.setInterval(
      update,
      30000
    );

    return () => window.clearInterval(interval);
  }, []);

  /* =======================================================
     LOAD COMPLETED POSTERS
     SKIP MISSING IMAGES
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

      if (!cancelled) {
        setAvailableCompletedPosters(
          results.filter(
            (src): src is string => src !== null
          )
        );
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, []);

  /* =======================================================
     UPCOMING AND COMPLETED EVENTS
  ======================================================= */

  const upcomingEvents = useMemo(
    () =>
      currentTime === null
        ? []
        : getUpcomingEvents(currentTime),
    [currentTime]
  );

  const completedEvents = useMemo(
    () =>
      currentTime === null
        ? []
        : getCompletedEvents(currentTime),
    [currentTime]
  );

  /* =======================================================
     COMPLETED POSTERS WITH CATEGORIES
  ======================================================= */

  const completedPosters = useMemo<
    CompletedPoster[]
  >(
    () =>
      availableCompletedPosters.map(
        (image, index) => {
          const filename =
            image.split("/").pop() || "";

          const title = filename
            .replace(/\.[^.]+$/, "")
            .replace(/^C\d+\s*/, "")
            .replace(/([a-z])([A-Z])/g, "$1 $2");

          const posterNumber = Number(
            filename.match(/^C(\d+)/)?.[1] ?? 0
          );

          return {
            id: `poster-${index}`,
            image,
            title,

            group:
              EXTRA_COMPLETED_POSTER_GROUPS[
                filename
              ] ??
              COMPLETED_POSTER_GROUPS[
                posterNumber
              ] ??
              "COMMUNITY_SOCIALS",
          };
        }
      ),
    [availableCompletedPosters]
  );

  const filteredCompletedPosters = useMemo(
    () =>
      completedFilter === "ALL"
        ? completedPosters
        : completedPosters.filter(
            (poster) =>
              poster.group === completedFilter
          ),
    [completedPosters, completedFilter]
  );

  /* =======================================================
     SECTION NAVIGATION
  ======================================================= */

  const goToSection = useCallback(
    (index: number) => {
      const next = Math.max(
        0,
        Math.min(SECTION_COUNT - 1, index)
      );

      activeSectionRef.current = next;
      setActiveSection(next);

      // On mobile, sections use normal page scrolling.
      if (
        typeof window !== "undefined" &&
        window.innerWidth < 1024
      ) {
        const sectionIds = [
          "events-hero",
          "upcoming-events",
          "completed-events",
        ];

        document
          .getElementById(sectionIds[next])
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
      }
    },
    []
  );

  const moveSection = useCallback(
    (direction: number) => {
      if (scrollLockRef.current) return;

      const next = Math.max(
        0,
        Math.min(
          SECTION_COUNT - 1,
          activeSectionRef.current + direction
        )
      );

      if (
        next === activeSectionRef.current
      ) {
        return;
      }

      scrollLockRef.current = true;

      goToSection(next);

      if (unlockRef.current !== null) {
        window.clearTimeout(
          unlockRef.current
        );
      }

      unlockRef.current =
        window.setTimeout(() => {
          scrollLockRef.current = false;
          unlockRef.current = null;
        }, SLIDE_DURATION);
    },
    [goToSection]
  );

  useEffect(() => {
    selectedEventRef.current = selectedEvent;
  }, [selectedEvent]);

  /* =======================================================
     DESKTOP MOUSE WHEEL
  ======================================================= */

  useEffect(() => {
    const onWheel = (event: WheelEvent) => {
      if (window.innerWidth < 1024) return;
      if (selectedEventRef.current) return;
      if (event.ctrlKey) return;

      event.preventDefault();

      if (scrollLockRef.current) return;

      wheelAccumulationRef.current +=
        event.deltaY;

      if (wheelResetRef.current !== null) {
        window.clearTimeout(
          wheelResetRef.current
        );
      }

      wheelResetRef.current =
        window.setTimeout(() => {
          wheelAccumulationRef.current = 0;
        }, 160);

      if (
        Math.abs(
          wheelAccumulationRef.current
        ) < 25
      ) {
        return;
      }

      const direction =
        wheelAccumulationRef.current > 0
          ? 1
          : -1;

      wheelAccumulationRef.current = 0;

      moveSection(direction);
    };

    window.addEventListener("wheel", onWheel, {
      passive: false,
    });

    return () => {
      window.removeEventListener(
        "wheel",
        onWheel
      );

      if (wheelResetRef.current !== null) {
        window.clearTimeout(
          wheelResetRef.current
        );
      }
    };
  }, [moveSection]);

  /* =======================================================
     KEYBOARD NAVIGATION
  ======================================================= */

  useEffect(() => {
    const onKeyDown = (
      event: KeyboardEvent
    ) => {
      if (window.innerWidth < 1024) return;
      if (selectedEventRef.current) return;

      const target = event.target;

      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          [
            "INPUT",
            "TEXTAREA",
            "SELECT",
          ].includes(target.tagName))
      ) {
        return;
      }

      if (
        event.key === "ArrowDown" ||
        event.key === "PageDown"
      ) {
        event.preventDefault();
        moveSection(1);
      }

      if (
        event.key === "ArrowUp" ||
        event.key === "PageUp"
      ) {
        event.preventDefault();
        moveSection(-1);
      }

      if (event.key === "Home") {
        event.preventDefault();
        goToSection(0);
      }

      if (event.key === "End") {
        event.preventDefault();
        goToSection(2);
      }
    };

    window.addEventListener(
      "keydown",
      onKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        onKeyDown
      );
    };
  }, [moveSection, goToSection]);

  /* =======================================================
     DESKTOP SCROLL LOCK
  ======================================================= */

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    const oldHtmlOverflow =
      html.style.overflow;

    const oldBodyOverflow =
      body.style.overflow;

    const apply = () => {
      if (window.innerWidth >= 1024) {
        html.style.overflow = "hidden";
        body.style.overflow = "hidden";
        window.scrollTo(0, 0);
      } else {
        html.style.overflow =
          oldHtmlOverflow;

        body.style.overflow =
          oldBodyOverflow;
      }
    };

    apply();

    window.addEventListener(
      "resize",
      apply
    );

    return () => {
      window.removeEventListener(
        "resize",
        apply
      );

      html.style.overflow =
        oldHtmlOverflow;

      body.style.overflow =
        oldBodyOverflow;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (unlockRef.current !== null) {
        window.clearTimeout(
          unlockRef.current
        );
      }
    };
  }, []);

  const closeEvent = useCallback(() => {
    setSelectedEvent(null);
  }, []);

  /* =======================================================
     PAGE RENDER
  ======================================================= */

  return (
    <main className="hyve-events-page w-full bg-white text-black">
      <Header />

      <div className="events-slide-stage">
        <div
          className="events-slide-track"
          style={
            {
              "--events-active-section":
                activeSection,
            } as CSSProperties
          }
        >
          {/* =============================================
              SECTION 1 — HERO
          ============================================= */}

          <section
            id="events-hero"
            className="events-screen events-hero-section relative flex items-center overflow-hidden bg-black text-white"
          >
            <div className="absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/running-banner.png"
                alt="HyveSports running event"
                className="events-hero-image h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/65 to-black/15" />
            </div>

            <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 sm:px-10 lg:px-12">
              <div className="max-w-[650px]">
                <p className="events-hero-text text-[11px] font-black uppercase tracking-[0.16em]">
                  WE ARE HYVESPORTS
                </p>

                <h1 className="events-hero-text mt-5 text-[48px] font-black uppercase leading-[0.86] tracking-[-0.05em] sm:text-[60px] lg:text-[76px]">
                  OUR{" "}
                  <span className="text-[#FFD400]">
                    EVENTS
                  </span>
                </h1>

                <p className="events-hero-text mt-6 max-w-[570px] text-[15px] leading-7">
                  From mass-participation races to
                  multisport competitions and
                  emerging sports, we create
                  sporting experiences that bring
                  people together.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    goToSection(1)
                  }
                  className="events-hero-text mt-7 bg-white px-7 py-4 text-[11px] font-black uppercase text-black hover:bg-[#FFD400]"
                >
                  EXPLORE EVENTS
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                goToSection(1)
              }
              className="absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 text-[9px] font-black uppercase tracking-[0.2em] lg:block"
            >
              SCROLL TO EXPLORE
            </button>
          </section>

          {/* =============================================
              SECTION 2 — UPCOMING EVENTS
          ============================================= */}

          <section
            id="upcoming-events"
            className="events-screen events-upcoming-section relative bg-[#F1F1EF]"
          >
            <div className="events-upcoming-container mx-auto flex h-full w-full max-w-[1450px] flex-col px-5 py-3 lg:px-8">
              <div className="events-section-heading mb-3 flex shrink-0 items-end justify-between gap-4 border-b border-black/10 pb-3">
                <div>
                  <p className="mb-2 text-[10px] font-black uppercase tracking-[0.16em] text-black/60">
                    DISCOVER OUR RACES
                  </p>

                  <h2 className="text-[35px] font-black uppercase leading-none tracking-[-0.04em] sm:text-[45px] lg:text-[clamp(30px,3.5vw,52px)]">
                    UPCOMING{" "}
                    <span className="text-[#D4AF00]">
                      EVENTS
                    </span>
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    goToSection(2)
                  }
                  className="shrink-0 text-[10px] font-black uppercase hover:text-[#D4AF00]"
                >
                  COMPLETED EVENTS
                </button>
              </div>

              {upcomingEvents.length > 0 ? (
                <div className="events-upcoming-carousel relative min-h-0 flex-1">
                  <UpcomingCarousel
                    events={upcomingEvents}
                    onOpen={setSelectedEvent}
                  />
                </div>
              ) : (
                <div className="flex flex-1 items-center justify-center text-sm text-black/60">
                  {currentTime === null
                    ? "Loading upcoming events..."
                    : "No upcoming events at the moment."}
                </div>
              )}

              <button
                type="button"
                onClick={() =>
                  goToSection(2)
                }
                className="mt-2 hidden shrink-0 self-center text-[10px] font-black uppercase tracking-[0.1em] text-black/60 hover:text-black lg:block"
              >
                SCROLL FOR COMPLETED EVENTS
              </button>
            </div>
          </section>

          {/* =============================================
              SECTION 3 — COMPLETED EVENTS
          ============================================= */}

          <section
            id="completed-events"
            className="events-screen events-completed-section relative flex flex-col justify-center overflow-hidden bg-[#F1F1EF]"
          >
            <div className="mx-auto w-full max-w-[1450px] px-5 lg:px-8">
              <div className="mb-6 border-b border-black/10 pb-4">
                <p className="mb-2 text-[10px] font-black uppercase tracking-[0.16em] text-black/60">
                  OUR JOURNEY
                </p>

                <h2 className="text-[35px] font-black uppercase leading-none tracking-[-0.04em] sm:text-[45px] lg:text-[54px]">
                  COMPLETED{" "}
                  <span className="text-[#D4AF00]">
                    EVENTS
                  </span>
                </h2>
              </div>
            </div>

            {/* CATEGORY FILTERS */}

            <div
              className="mx-auto mb-5 flex w-full max-w-[1450px] flex-wrap gap-2 px-5 lg:px-8"
              role="group"
              aria-label="Filter completed events by category"
            >
              {COMPLETED_EVENT_FILTERS.map(
                (filter) => {
                  const count =
                    filter.value === "ALL"
                      ? completedPosters.length
                      : completedPosters.filter(
                          (poster) =>
                            poster.group ===
                            filter.value
                        ).length;

                  const isActive =
                    completedFilter ===
                    filter.value;

                  return (
                    <button
                      key={filter.value}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() =>
                        setCompletedFilter(
                          filter.value
                        )
                      }
                      className={`border px-3 py-2.5 text-[9px] font-black uppercase tracking-[0.04em] transition-colors sm:text-[10px] ${
                        isActive
                          ? "border-black bg-black text-[#FFD400]"
                          : "border-black/25 bg-white text-black hover:border-black hover:bg-[#FFD400]"
                      }`}
                    >
                      {filter.label} ({count})
                    </button>
                  );
                }
              )}
            </div>

            {/* MOVING COMPLETED CAROUSEL */}

            <CompletedCarousel
              key={completedFilter}
              posters={
                filteredCompletedPosters
              }
              onOpen={setSelectedEvent}
            />

            <div className="mx-auto mt-5 flex w-full max-w-[1450px] items-center justify-between px-5 lg:px-8">
              <p className="text-[10px] font-black uppercase tracking-[0.12em] text-black/50">
                A LEGACY OF SPORTING EXPERIENCES
              </p>

              <button
                type="button"
                onClick={() =>
                  goToSection(0)
                }
                className="text-[10px] font-black uppercase hover:text-[#D4AF00]"
              >
                BACK TO TOP
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* =============================================
          SECTION NAVIGATION DOTS
      ============================================= */}

      <div className="pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
        {[
          "OUR EVENTS",
          "UPCOMING",
          "COMPLETED",
        ].map((label, index) => (
          <button
            key={label}
            type="button"
            aria-label={`Go to ${label}`}
            onClick={() =>
              goToSection(index)
            }
            className={`pointer-events-auto h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
              activeSection === index
                ? "scale-125 border-[#FFD400] bg-[#FFD400]"
                : "border-black/40 bg-white/70 hover:bg-[#FFD400]"
            }`}
          />
        ))}
      </div>

      {/* =============================================
          EVENT DETAILS PANEL
      ============================================= */}

      {selectedEvent && (
        <EventDetails
          key={selectedEvent.id}
          event={selectedEvent}
          onClose={closeEvent}
          isCompleted={completedEvents.some(
            (event) =>
              event.id === selectedEvent.id
          )}
        />
      )}

      {/* =============================================
          PAGE-SPECIFIC STYLES
      ============================================= */}

      <style jsx global>{`
        /* DESKTOP FULL-SCREEN LAYOUT */

        @media (min-width: 1024px) {
          html:has(.hyve-events-page),
          body:has(.hyve-events-page) {
            height: 100dvh !important;
            overflow: hidden !important;
            scroll-snap-type: none !important;
          }

          .hyve-events-page {
            position: relative !important;
            height: 100dvh !important;
            min-height: 0 !important;
            padding: 0 !important;
            overflow: hidden !important;
          }

          body:has(.hyve-events-page) > footer {
            position: fixed !important;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 80;
            height: 84px;
            margin: 0 !important;
          }

          .events-slide-stage {
            position: absolute !important;
            top: 68px;
            right: 0;
            bottom: 84px;
            left: 0;
            height: auto !important;
            overflow: hidden !important;
          }

          .events-slide-track {
            display: flex !important;
            flex-direction: column !important;
            width: 100%;
            height: 300% !important;

            transform: translate3d(
              0,
              calc(
                var(--events-active-section) *
                  -33.3333333333%
              ),
              0
            ) !important;

            transition: transform 900ms
              cubic-bezier(0.77, 0, 0.175, 1);

            will-change: transform;
          }

          .events-screen {
            position: relative;
            flex: 0 0 33.3333333333%;
            width: 100%;
            height: 33.3333333333%;
            min-height: 0 !important;
            overflow: hidden !important;
          }

          .events-upcoming-container {
            padding-top: 8px !important;
            padding-bottom: 8px !important;
          }

          .events-section-heading {
            margin-bottom: 8px !important;
            padding-bottom: 8px !important;
          }

          .events-event-card {
            height: auto !important;
            min-height: 0 !important;
            width: 100%;
            overflow: hidden !important;
          }
        }

        /* EVENT CARD IMAGE */

        .events-card-image {
          position: relative;
          width: 100%;
          height: auto !important;
          aspect-ratio: 1080 / 1120;
          flex: 0 0 auto;
          min-height: 0;
          overflow: hidden;
          background: #000;
        }

        .events-card-image img {
          display: block;
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          object-position: center center !important;
        }

        /* COMPLETED CAROUSEL */

        .events-completed-track {
          animation: eventsCompletedMove
            var(--completed-duration, 32s)
            linear infinite;

          will-change: transform;
        }

        .events-completed-track:hover,
        .events-completed-track:focus-within {
          animation-play-state: paused;
        }

        @keyframes eventsCompletedMove {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        /* MOBILE LAYOUT */

        @media (max-width: 1023px) {
          html:has(.hyve-events-page),
          body:has(.hyve-events-page) {
            height: auto !important;
            overflow-x: hidden !important;
            overflow-y: auto !important;
            scroll-snap-type: none !important;
          }

          .hyve-events-page {
            position: relative;
            height: auto !important;
            min-height: 100dvh;
            padding-top: 68px !important;
            overflow: visible !important;
          }

          .events-slide-stage {
            position: relative;
            height: auto !important;
            overflow: visible !important;
          }

          .events-slide-track {
            display: block;
            height: auto !important;
            transform: none !important;
            transition: none !important;
          }

          .events-screen {
            position: relative;
            height: auto !important;
            min-height: calc(100dvh - 68px);
            overflow: hidden;
          }

          .events-upcoming-container {
            height: auto;
            padding-top: 30px;
            padding-bottom: 30px;
          }

          .events-upcoming-carousel {
            flex: none;
            min-height: 0;
          }

          .events-mobile-carousel {
            scroll-snap-type: x mandatory;
            scrollbar-width: none;
          }

          .events-mobile-carousel::-webkit-scrollbar {
            display: none;
          }

          .events-mobile-carousel > div {
            scroll-snap-align: center;
          }

          .events-event-card {
            height: auto;
          }

          body:has(.hyve-events-page) > footer {
            position: relative !important;
          }
        }

        /* DETAILS PANEL ANIMATION */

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
          animation: eventsDetailEnter 480ms
            cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {
          .events-slide-track {
            transition: none !important;
          }
        .events-detail-panel {
            animation: none !important;
          }

          .events-completed-track {
            animation-play-state: paused;
          }
        }
      `}</style>
    </main>
  );
}