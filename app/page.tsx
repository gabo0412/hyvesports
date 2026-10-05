"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Header from "@/components/Header";

import {
  upcomingEvents,
  type EventItem,
} from "./data/event";

/* =========================================================
   TYPES
========================================================= */

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

/* =========================================================
   COUNTDOWN CALCULATOR
========================================================= */

function calculateTimeLeft(targetDate: string): TimeLeft {
  const target = new Date(targetDate).getTime();
  const now = Date.now();
  const difference = target - now;

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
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
  };
}

/* =========================================================
   HOME PAGE
========================================================= */

export default function HomePage() {
  const visibleEvents = 4;

  const [eventStart, setEventStart] = useState(0);

  const [eventDirection, setEventDirection] = useState<
    "next" | "previous"
  >("next");

  const [isAnimating, setIsAnimating] = useState(false);

  /* =======================================================
     MOBILE SWIPE
  ======================================================= */

  const [mobileEventIndex, setMobileEventIndex] = useState(0);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const mobileCanGoNext =
    mobileEventIndex < upcomingEvents.length - 1;

  const mobileCanGoPrevious =
    mobileEventIndex > 0;

  const handleTouchStart = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    touchStartX.current =
      event.touches[0].clientX;

    touchStartY.current =
      event.touches[0].clientY;
  };

  const handleTouchEnd = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    if (
      touchStartX.current === null ||
      touchStartY.current === null
    ) {
      return;
    }

    const touchEndX =
      event.changedTouches[0].clientX;

    const touchEndY =
      event.changedTouches[0].clientY;

    const deltaX =
      touchEndX - touchStartX.current;

    const deltaY =
      touchEndY - touchStartY.current;

    const minimumSwipeDistance = 50;

    /*
      Only treat the gesture as a horizontal swipe
      when horizontal movement is greater than
      vertical movement.
    */

    if (
      Math.abs(deltaX) > minimumSwipeDistance &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      if (
        deltaX < 0 &&
        mobileCanGoNext
      ) {
        setMobileEventIndex(
          (current) => current + 1
        );
      }

      if (
        deltaX > 0 &&
        mobileCanGoPrevious
      ) {
        setMobileEventIndex(
          (current) => current - 1
        );
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  /* =======================================================
     EVENT CAROUSEL LIMITS
  ======================================================= */

  const maxEventStart = Math.max(
    upcomingEvents.length - visibleEvents,
    0
  );

  const canGoNext =
    eventStart < maxEventStart;

  const canGoPrevious =
    eventStart > 0;

  /* =======================================================
     NEXT EVENTS
  ======================================================= */

  const nextEvents = () => {
    if (!canGoNext || isAnimating) {
      return;
    }

    setEventDirection("next");
    setIsAnimating(true);

    window.setTimeout(() => {
      setEventStart((current) =>
        Math.min(
          current + visibleEvents,
          maxEventStart
        )
      );

      setIsAnimating(false);
    }, 350);
  };

  /* =======================================================
     PREVIOUS EVENTS
  ======================================================= */

  const previousEvents = () => {
    if (!canGoPrevious || isAnimating) {
      return;
    }

    setEventDirection("previous");
    setIsAnimating(true);

    window.setTimeout(() => {
      setEventStart((current) =>
        Math.max(
          current - visibleEvents,
          0
        )
      );

      setIsAnimating(false);
    }, 350);
  };

  /* =======================================================
     DISPLAYED EVENTS
  ======================================================= */

  const displayedEvents =
    upcomingEvents.slice(
      eventStart,
      eventStart + visibleEvents
    );

  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-black">
      <Header />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-black">
        <div
          className="
            mx-auto
            grid
            min-h-[500px]
            max-w-[1600px]
            grid-cols-1
            lg:grid-cols-[44%_56%]
          "
        >
          {/* =================================================
              HERO COPY
          ================================================= */}

          <div
            className="
              relative
              z-10
              flex
              flex-col
              justify-center
              px-6
              py-14
              sm:px-10
              lg:px-12
              xl:px-16
            "
          >
            <div className="mb-5 flex items-center gap-3">
              <span
                className="
                  whitespace-nowrap
                  text-[9px]
                  font-black
                  uppercase
                  tracking-[0.12em]
                  text-white
                  sm:text-[10px]
                  sm:tracking-[0.16em]
                "
              >
                A SPORTS COMPANY
              </span>
            </div>

            <h1
              className="
                max-w-full
                overflow-visible
                text-[30px]
                font-black
                uppercase
                leading-[0.9]
                tracking-[-0.055em]
                text-white
                sm:text-[52px]
                sm:leading-[0.88]
                sm:tracking-[-0.05em]
                md:text-[60px]
                lg:max-w-[700px]
                lg:text-[68px]
                xl:text-[56px]
              "
            >
              <span className="block whitespace-nowrap">
                WE BUILD PREMIUM
              </span>

              <span className="block whitespace-nowrap text-[#FFD400]">
                SPORTING EXPERIENCES.
              </span>
            </h1>

            <p
              className="
                mt-6
                max-w-[560px]
                text-[12px]
                font-medium
                leading-5
                text-white
                sm:text-[14px]
                sm:leading-6
              "
            >
              HyveSports PH creates, manages, and delivers premium sporting experiences—from mass-participation events to emerging sports across the Philippines and Asia.
            </p>

            <div
              className="
                mt-7
                flex
                flex-col
                items-start
                gap-3
                sm:flex-row
                sm:flex-wrap
              "
            >
              <Link
                href="/events"
                className="
                  inline-flex
                  min-h-[48px]
                  items-center
                  justify-center
                  bg-[#FFD400]
                  px-7
                  py-4
                  text-[9px]
                  font-black
                  uppercase
                  text-black
                  transition-all
                  hover:bg-white
                  sm:text-[10px]
                "
              >
                EXPLORE EVENTS

                <span className="ml-4">
                  →
                </span>
              </Link>

              <Link
                href="/partner-with-us"
                className="
                  inline-flex
                  min-h-[48px]
                  items-center
                  justify-center
                  border
                  border-[#FFD400]
                  px-7
                  py-4
                  text-[9px]
                  font-black
                  uppercase
                  text-white
                  transition-all
                  hover:bg-[#FFD400]
                  hover:text-black
                  sm:text-[10px]
                "
              >
                PARTNER WITH US

                <span className="ml-4">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* =================================================
              HERO IMAGE
          ================================================= */}

          <div
            className="
              relative
              min-h-[340px]
              overflow-hidden
              bg-black
              lg:min-h-0
            "
          >
            <img
              src="/images/home-hero-running.png"
              alt="Runners competing in a sports event"
              className="
                absolute
                inset-0
                h-full
                w-full
                object-cover
                object-center
              "
            />

            <div className="absolute inset-0 bg-black/25" />

            <div
              className="
                absolute
                right-[8%]
                top-[-10%]
                h-[700px]
                w-[80px]
                rotate-[20deg]
                bg-[#FFD400]/20
              "
            />

            <div
              className="
                absolute
                inset-0
                bg-[radial-gradient(circle_at_60%_50%,rgba(255,212,0,0.12),transparent_45%)]
              "
            />
          </div>
        </div>

        {/* =====================================================
            DESKTOP STATS
        ===================================================== */}

        <div
          className="
            absolute
            right-[3%]
            top-1/2
            z-30
            hidden
            w-[300px]
            -translate-y-1/2
            lg:block
          "
        >
          <div className="border border-white/20 bg-black/95 shadow-2xl">
            <StatItem
              number="16+"
              label="YEARS OF EXPERIENCE"
            />

            <StatItem
              number="300+"
              label="EVENTS ORGANIZED"
            />

            <StatItem
              number="500K+"
              label="PARTICIPANTS NATIONWIDE"
            />
          </div>
        </div>
      </section>

      {/* =====================================================
          MOBILE STATS
      ===================================================== */}

      <section className="bg-black px-5 py-7 lg:hidden">
        <div
          className="
            mx-auto
            grid
            max-w-[600px]
            grid-cols-3
            divide-x
            divide-white/15
            border
            border-white/10
          "
        >
          <MobileStat
            number="16+"
            label="YEARS"
          />

          <MobileStat
            number="300+"
            label="EVENTS"
          />

          <MobileStat
            number="500K+"
            label="PARTICIPANTS"
          />
        </div>
      </section>

      {/* =====================================================
          UPCOMING EVENTS
      ===================================================== */}

      <section
        className="
          relative
          overflow-hidden
          bg-white
          py-10
          sm:py-12
        "
      >
        <div
          className="
            relative
            z-10
            mx-auto
            max-w-[1600px]
            px-5
            sm:px-6
            lg:px-8
          "
        >
          {/* =================================================
              SECTION HEADER
          ================================================= */}

          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h2
                className="
                  text-[16px]
                  font-black
                  uppercase
                  tracking-[0.03em]
                  text-black
                "
              >
                UPCOMING EVENTS
              </h2>
            </div>

            <Link
              href="/events"
              className="
                hidden
                text-[10px]
                font-black
                uppercase
                tracking-[0.05em]
                text-black
                transition-colors
                hover:text-[#FFD400]
                sm:block
              "
            >
              VIEW ALL EVENTS

              <span className="ml-3 text-[#FFD400]">
                →
              </span>
            </Link>
          </div>

          {/* =================================================
              EVENTS
          ================================================= */}

          {upcomingEvents.length > 0 ? (
            <>
              {/* =================================================
                  MOBILE EVENT CAROUSEL
              ================================================= */}

              <div className="block sm:hidden">
                <div
                  className="
                    overflow-hidden
                    touch-pan-y
                    select-none
                  "
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  <div
                    className="
                      flex
                      transition-transform
                      duration-300
                      ease-out
                    "
                    style={{
                      transform: `translateX(-${
                        mobileEventIndex * 100
                      }%)`,
                    }}
                  >
                    {upcomingEvents.map(
                      (event: EventItem) => (
                        <div
                          key={event.id}
                          className="
                            w-full
                            shrink-0
                            px-0
                          "
                        >
                          <EventCard
                            event={event}
                          />
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* MOBILE SWIPE INDICATOR */}

                <div className="mt-5 flex items-center justify-center gap-2">
                  {upcomingEvents.map(
                    (event, index) => (
                      <button
                        key={event.id}
                        type="button"
                        aria-label={`Go to event ${
                          index + 1
                        }`}
                        onClick={() =>
                          setMobileEventIndex(index)
                        }
                        className={`
                          h-1.5
                          transition-all
                          duration-300
                          ${
                            index ===
                            mobileEventIndex
                              ? "w-7 bg-black"
                              : "w-1.5 bg-black/20"
                          }
                        `}
                      />
                    )
                  )}
                </div>

                {/* MOBILE ARROWS */}

                <div className="mt-5 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileEventIndex(
                        (current) =>
                          Math.max(
                            current - 1,
                            0
                          )
                      )
                    }
                    disabled={
                      !mobileCanGoPrevious
                    }
                    aria-label="Previous event"
                    className={`
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      border
                      border-black
                      text-lg
                      font-bold
                      ${
                        mobileCanGoPrevious
                          ? "bg-black text-white"
                          : "cursor-not-allowed bg-white text-black/20"
                      }
                    `}
                  >
                    ←
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setMobileEventIndex(
                        (current) =>
                          Math.min(
                            current + 1,
                            upcomingEvents.length - 1
                          )
                      )
                    }
                    disabled={
                      !mobileCanGoNext
                    }
                    aria-label="Next event"
                    className={`
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      border
                      border-black
                      text-lg
                      font-bold
                      ${
                        mobileCanGoNext
                          ? "bg-black text-white"
                          : "cursor-not-allowed bg-white text-black/20"
                      }
                    `}
                  >
                    →
                  </button>
                </div>
              </div>

              {/* =================================================
                  DESKTOP / TABLET EVENT CAROUSEL
              ================================================= */}

              <div className="hidden sm:block">
                <div className="relative">
                  <div className="overflow-hidden">
                    <div
                      className={`
                        grid
                        grid-cols-2
                        gap-4
                        lg:grid-cols-4
                        ${
                          isAnimating
                            ? eventDirection ===
                              "next"
                              ? "animate-events-next"
                              : "animate-events-previous"
                            : ""
                        }
                      `}
                    >
                      {displayedEvents.map(
                        (event: EventItem) => (
                          <EventCard
                            key={event.id}
                            event={event}
                          />
                        )
                      )}
                    </div>
                  </div>

                  {/* DESKTOP RIGHT ARROW */}

                  {canGoNext && (
                    <button
                      type="button"
                      onClick={nextEvents}
                      aria-label="Next events"
                      className="
                        absolute
                        -right-4
                        top-1/2
                        z-20
                        hidden
                        h-12
                        w-12
                        -translate-y-1/2
                        items-center
                        justify-center
                        border
                        border-black
                        bg-black
                        text-xl
                        font-bold
                        text-white
                        shadow-lg
                        transition-all
                        hover:bg-[#FFD400]
                        hover:text-black
                        xl:flex
                      "
                    >
                      →
                    </button>
                  )}

                  {/* DESKTOP LEFT ARROW */}

                  {canGoPrevious && (
                    <button
                      type="button"
                      onClick={previousEvents}
                      aria-label="Previous events"
                      className="
                        absolute
                        -left-4
                        top-1/2
                        z-20
                        hidden
                        h-12
                        w-12
                        -translate-y-1/2
                        items-center
                        justify-center
                        border
                        border-black
                        bg-black
                        text-xl
                        font-bold
                        text-white
                        shadow-lg
                        transition-all
                        hover:bg-[#FFD400]
                        hover:text-black
                        xl:flex
                      "
                    >
                      ←
                    </button>
                  )}
                </div>

                {/* TABLET ARROWS */}

                <div className="mt-5 flex justify-end gap-2 xl:hidden">
                  <button
                    type="button"
                    onClick={previousEvents}
                    disabled={!canGoPrevious}
                    aria-label="Previous events"
                    className={`
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      border
                      border-black
                      text-lg
                      font-bold
                      ${
                        canGoPrevious
                          ? "bg-black text-white hover:bg-[#FFD400] hover:text-black"
                          : "cursor-not-allowed bg-white text-black/20"
                      }
                    `}
                  >
                    ←
                  </button>

                  <button
                    type="button"
                    onClick={nextEvents}
                    disabled={!canGoNext}
                    aria-label="Next events"
                    className={`
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      border
                      border-black
                      text-lg
                      font-bold
                      ${
                        canGoNext
                          ? "bg-black text-white hover:bg-[#FFD400] hover:text-black"
                          : "cursor-not-allowed bg-white text-black/20"
                      }
                    `}
                  >
                    →
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div
              className="
                border
                border-black/10
                bg-white
                px-6
                py-16
                text-center
              "
            >
              <p
                className="
                  text-sm
                  font-black
                  uppercase
                  tracking-[0.1em]
                "
              >
                NO UPCOMING EVENTS
              </p>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================
          OUR PARTNERS
      ===================================================== */}

      <PartnersSection />
    </main>
  );
}

/* =========================================================
   PRIORITY PARTNER LOGOS
========================================================= */

const priorityPartnerLogos = [
  "GARMIN.PNG",
  "YAKULT.PNG",
  "JCI.PNG",
  "ACER.PNG",
  "Herbalife - Colored.PNG",
  "LEGARDE.PNG",
  "SPORTS CENTRAL INC.PNG",
  "UNDER ARMOUR.PNG",
  "IMODIUM.PNG",
  "LISTERINE.PNG",
];

/* =========================================================
   ALL OTHER PARTNER LOGOS
========================================================= */

const otherPartnerLogos = [
  "WILKINS.PNG",
  "VELORIAN.PNG",
  "TMR.PNG",
  "TRONIX.PNG",
  "TITAN PH.PNG",
  "THE PINK INC.PNG",
  "STARBALM.PNG",
  "SIP PLUS.PNG",
  "RUDY PROJECT.PNG",
  "ROTARY.PNG",
  "REV.PNG",
  "QUAKER.PNG",
  "PLANET SPORTS.PNG",
  "PICKLEBALL PH.PNG",
  "PHILSTAR.PNG",
  "OGAWA.PNG",
  "NUTRIFIZZ.PNG",
  "MIZUNO.PNG",
  "MET PARK.PNG",
  "MET LIVE.PNG",
  "LINDT.PNG",
  "LANSON.PNG",
  "LANGSDOM.PNG",
  "HYDRO AID.PNG",
  "Goodday Friz.PNG",
  "FNG.PNG",
  "FITBAR.PNG",
  "FEDERAL LAND.PNG",
  "EVER ORGANICS.PNG",
  "DOOH.PNG",
  "CARMAN'S.PNG",
  "AVOLUTION.PNG",
];

/* =========================================================
   PARTNERS SECTION
========================================================= */

function PartnersSection() {
  return (
    <section className="bg-white py-10 sm:py-14 lg:py-16">
      <div
        className="
          mx-auto
          max-w-[1600px]
          px-5
          sm:px-6
          lg:px-8
        "
      >
        {/* =================================================
            SECTION TITLE
        ================================================= */}

        <div className="mb-8 flex items-center gap-3 sm:mb-10">
          <h2
            className="
              text-[15px]
              font-black
              uppercase
              tracking-[0.03em]
              text-black
              sm:text-[18px]
            "
          >
            OUR PARTNERS
          </h2>
        </div>

        {/* =================================================
            PRIORITY PARTNERS
        ================================================= */}

        <div
          className="
            mx-auto
            grid
            max-w-[1200px]
            grid-cols-2
            items-center
            justify-items-center
            gap-x-5
            gap-y-5
            sm:grid-cols-3
            sm:gap-x-8
            sm:gap-y-7
            md:grid-cols-5
            md:gap-x-10
            md:gap-y-8
          "
        >
          {priorityPartnerLogos.map((logo, index) => {
            const staggerClass =
              index % 5 === 1
                ? "md:translate-y-5"
                : index % 5 === 3
                  ? "md:-translate-y-3"
                  : index % 5 === 4
                    ? "md:translate-y-4"
                    : "";

            return (
              <div
                key={logo}
                className={`
                  flex
                  h-[85px]
                  w-full
                  items-center
                  justify-center
                  ${staggerClass}
                  sm:h-[100px]
                  md:h-[115px]
                `}
              >
                <img
                  src={`/images/partners/${encodeURIComponent(
                    logo
                  )}`}
                  alt={logo.replace(
                    /\.[^/.]+$/,
                    ""
                  )}
                  loading="lazy"
                  className="
                    block
                    h-auto
                    w-auto
                    max-h-[65px]
                    max-w-[135px]
                    object-contain
                    transition-transform
                    duration-300
                    hover:scale-110
                    sm:max-h-[75px]
                    sm:max-w-[155px]
                    md:max-h-[85px]
                    md:max-w-[180px]
                  "
                />
              </div>
            );
          })}
        </div>

        {/* =================================================
            DIVIDER
        ================================================= */}

        <div className="mx-auto my-10 h-px max-w-[1200px] bg-black/10 sm:my-12" />

        {/* =================================================
            REMAINING PARTNERS
        ================================================= */}

        <div
          className="
            grid
            grid-cols-4
            items-center
            gap-x-2
            gap-y-5
            sm:grid-cols-4
            sm:gap-x-5
            sm:gap-y-7
            md:grid-cols-5
            md:gap-x-7
            md:gap-y-8
            lg:grid-cols-6
            lg:gap-x-8
            lg:gap-y-10
            xl:grid-cols-7
            xl:gap-x-10
            xl:gap-y-12
          "
        >
          {otherPartnerLogos.map((logo) => (
            <div
              key={logo}
              className="
                flex
                h-[62px]
                w-full
                items-center
                justify-center
                overflow-hidden
                bg-white
                px-1
                py-1
                sm:h-[82px]
                sm:px-2
                md:h-[95px]
                md:px-3
                lg:h-[110px]
                lg:px-4
                xl:h-[120px]
              "
            >
              <img
                src={`/images/partners/${encodeURIComponent(
                  logo
                )}`}
                alt={logo.replace(
                  /\.[^/.]+$/,
                  ""
                )}
                loading="lazy"
                className="
                  block
                  h-auto
                  w-auto
                  max-h-[48px]
                  max-w-[88px]
                  object-contain
                  transition-transform
                  duration-300
                  hover:scale-110
                  sm:max-h-[62px]
                  sm:max-w-[125px]
                  md:max-h-[72px]
                  md:max-w-[145px]
                  lg:max-h-[82px]
                  lg:max-w-[165px]
                  xl:max-h-[92px]
                  xl:max-w-[185px]
                "
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   STAT ITEM
========================================================= */

function StatItem({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <div
      className="
        flex
        items-center
        gap-4
        border-b
        border-white/10
        px-5
        py-4
        last:border-b-0
      "
    >
      <div
        className="
          flex
          h-8
          w-8
          shrink-0
          items-center
          justify-center
          border
          border-white/20
          text-[#FFD400]
        "
      >
        ✦
      </div>

      <div>
        <div
          className="
            text-[22px]
            font-black
            leading-none
            text-[#FFD400]
          "
        >
          {number}
        </div>

        <div
          className="
            mt-1
            text-[7px]
            font-black
            uppercase
            tracking-[0.08em]
            text-white
          "
        >
          {label}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MOBILE STAT
========================================================= */

function MobileStat({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <div
      className="
        flex
        min-h-[82px]
        flex-col
        items-center
        justify-center
        px-2
        text-center
      "
    >
      <div
        className="
          text-[22px]
          font-black
          leading-none
          text-[#FFD400]
        "
      >
        {number}
      </div>

      <div
        className="
          mt-2
          text-[7px]
          font-black
          uppercase
          tracking-[0.08em]
          text-white
        "
      >
        {label}
      </div>
    </div>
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
      className="
        group
        block
        h-full
        overflow-hidden
        border
        border-black/10
        bg-white
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-[#FFD400]
        hover:shadow-[0_18px_40px_rgba(0,0,0,0.14)]
      "
    >
      {/* ===================================================
          EVENT IMAGE
      =================================================== */}

      <div
        className="
          relative
          w-full
          overflow-hidden
          bg-black
        "
      >
        <img
          src={event.image}
          alt={event.title}
          loading="lazy"
          className="
            block
            h-auto
            w-full
            object-contain
            object-center
            transition-transform
            duration-700
            group-hover:scale-[1.03]
          "
        />

        {/* DARK GRADIENT */}

        <div
          className="
            pointer-events-none
            absolute
            inset-x-0
            bottom-0
            h-1/2
            bg-gradient-to-t
            from-black/90
            via-black/35
            to-transparent
          "
        />

        {/* YELLOW DECORATION */}

        <div
          className="
            pointer-events-none
            absolute
            -right-12
            top-0
            h-[240px]
            w-[55px]
            rotate-[18deg]
            bg-[#FFD400]/20
          "
        />

        {/* EVENT TITLE */}

        <div
          className="
            absolute
            bottom-4
            left-4
            right-4
            z-10
          "
        >
          <p
            className="
              text-[9px]
              font-black
              uppercase
              tracking-[0.08em]
              text-[#FFD400]
            "
          >
            {event.year}
          </p>

          <h3
            className="
              mt-1
              text-[17px]
              font-black
              uppercase
              leading-[0.95]
              text-white
            "
          >
            {event.title}
          </h3>
        </div>
      </div>

      {/* ===================================================
          EVENT INFORMATION
      =================================================== */}

      <div className="bg-black">
        {/* COUNTDOWN */}

        {event.targetDate ? (
          <CountdownTimer
            targetDate={event.targetDate}
          />
        ) : (
          <div
            className="
              flex
              min-h-[92px]
              items-center
              justify-center
              px-4
            "
          >
            <span
              className="
                text-center
                text-[10px]
                font-black
                uppercase
                tracking-[0.12em]
                text-[#FFD400]
              "
            >
              EVENT DETAILS COMING SOON
            </span>
          </div>
        )}

        {/* DETAILS */}

        <div
          className="
            border-t
            border-white/10
            bg-white
            px-4
            py-5
          "
        >
          <div className="flex gap-3">
            {/* DATE */}

            <div
              className="
                flex
                w-[55px]
                shrink-0
                flex-col
                items-center
                justify-center
                border
                border-black/15
                bg-white
                px-2
                py-2
              "
            >
              <span
                className="
                  text-[8px]
                  font-black
                  uppercase
                  text-black
                "
              >
                {event.month}
              </span>

              <span
                className="
                  text-[22px]
                  font-black
                  leading-none
                  text-black
                "
              >
                {event.day}
              </span>

              <span
                className="
                  text-[7px]
                  font-bold
                  text-black/60
                "
              >
                {event.year}
              </span>
            </div>

            {/* EVENT DETAILS */}

            <div
              className="
                flex
                min-w-0
                flex-1
                flex-col
                justify-center
              "
            >
              {/* LOCATION */}

              <div className="flex items-center gap-2">
                <CalendarIcon />

                <span
                  className="
                    truncate
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.03em]
                    text-black
                  "
                >
                  {event.location}
                </span>
              </div>

              {/* DISTANCE */}

              <p
                className="
                  mt-3
                  text-[9px]
                  font-black
                  uppercase
                  tracking-[0.05em]
                  text-black
                "
              >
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
  /*
    IMPORTANT:
    Do NOT calculate Date.now() during the initial render.

    The server and browser can render at slightly different
    times, which causes a hydration mismatch such as:

      Server: 02
      Client: 01

    Start with deterministic values instead, then calculate
    the real countdown after the component mounts.
  */

  const [timeLeft, setTimeLeft] =
    useState<TimeLeft>({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });

  useEffect(() => {
    const updateCountdown = () => {
      setTimeLeft(
        calculateTimeLeft(targetDate)
      );
    };

    /*
      Calculate immediately after mounting.
    */
    updateCountdown();

    /*
      Continue updating every second.
    */
    const interval =
      window.setInterval(() => {
        updateCountdown();
      }, 1000);

    return () => {
      window.clearInterval(interval);
    };
  }, [targetDate]);

  return (
    <div className="bg-black px-3 py-4">
      <div className="mb-3 text-center">
        <span
          className="
            text-[8px]
            font-black
            uppercase
            tracking-[0.18em]
            text-[#FFD400]
          "
        >
          EVENT STARTS IN
        </span>
      </div>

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

/* =========================================================
   COUNTDOWN UNIT
========================================================= */

function CountdownUnit({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div
      className="
        flex
        min-h-[58px]
        flex-col
        items-center
        justify-center
        border
        border-white/20
        bg-[#111111]
      "
    >
      <span
        className="
          text-[21px]
          font-black
          leading-none
          text-white
        "
      >
        {String(value).padStart(2, "0")}
      </span>

      <span
        className="
          mt-2
          text-[7px]
          font-black
          uppercase
          tracking-[0.08em]
          text-white/60
        "
      >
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
      className="mt-[1px] shrink-0"
    >
      <rect
        x="3"
        y="4"
        width="18"
        height="17"
        rx="1"
      />

      <line
        x1="16"
        y1="2"
        x2="16"
        y2="6"
      />

      <line
        x1="8"
        y1="2"
        x2="8"
        y2="6"
      />

      <line
        x1="3"
        y1="9"
        x2="21"
        y2="9"
      />

      <line
        x1="8"
        y1="13"
        x2="8"
        y2="13"
      />

      <line
        x1="12"
        y1="13"
        x2="12"
        y2="13"
      />

      <line
        x1="16"
        y1="13"
        x2="16"
        y2="13"
      />

      <line
        x1="8"
        y1="17"
        x2="8"
        y2="17"
      />

      <line
        x1="12"
        y1="17"
        x2="12"
        y2="17"
      />

      <line
        x1="16"
        y1="17"
        x2="16"
        y2="17"
      />
    </svg>
  );
}