"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Header from "@/components/Header";

type EventItem = {
  id: number;
  title: string;
  subtitle: string;
  date: string;
  location: string;
  category: string;
  image: string;
  targetDate?: string;
};

/* =========================================================
   ALL EVENTS
========================================================= */

const allEvents: EventItem[] = [
  {
    id: 1,
    title: "WATSONS X UNILAB SHARE THE ALAGA RUN",
    subtitle: "2026",
    date: "FEB 22, 2026",
    location: "SM MOA COMPLEX, PASAY CITY",
    category: "RUN • 1K • 3K • 5K • 10K",
    image: "/images/watsons-p1.jpg",
  },

  {
    id: 2,
    title: "THE MUSIC RUN BY ACER | INTEL",
    subtitle: "2026",
    date: "SEP 13 2026",
    location: "SM MOA COMPLEX, PASAY CITY",
    category: "RUN • 5K • 10K • 5K PARTY PACE",
    image: "/images/tmr-p1.jpg",
    targetDate: "2026-09-13T00:00:00+08:00",
  },

  {
    id: 3,
    title: "TRIFACTOR ASIA SERIES - PHILIPPINES",
    subtitle: "2026",
    date: "TBC 2026",
    location: "NEW CLARK CITY / CLARK",
    category: "TRIATHLON • RUN",
    image: "/images/tri-p4.jpg",
  },

  {
    id: 4,
    title: "AWR ASIA SHINE",
    subtitle: "2026",
    date: "TBC 2026",
    location: "ASIA",
    category: "WOMEN'S RUNNING",
    image: "/images/awr-1.jpg",
  },

  {
    id: 5,
    title: "COLORFEST",
    subtitle: "2026",
    date: "TBC 2026",
    location: "PHILIPPINES",
    category: "FUN RUN",
    image: "/images/colorfest-p1.jpg",
  },

  {
    id: 6,
    title: "PHILIPPINE FLAG FOOTBALL",
    subtitle: "2026",
    date: "TBC 2026",
    location: "PHILIPPINES",
    category: "FLAG FOOTBALL",
    image: "/images/mfl-p1.jpg",
  },

  {
    id: 7,
    title: "YAKULT 10-MILER",
    subtitle: "2026",
    date: "OCT 18 2026",
    location: "DAVAO • CEBU • MANILA",
    category: "10-MILER",
    image: "/images/yakult-1.jpg",
    targetDate: "2026-10-18T00:00:00+08:00",
  },

  {
    id: 8,
    title: "GARMIN RUN MARATHON SERIES - PHILIPPINES",
    subtitle: "2026",
    date: "OCT 25 2026",
    location: "SM MOA COMPLEX, PASAY CITY",
    category: "RUN • 5K • 10K • 21K",
    image: "/images/garmin-1.jpg",
    targetDate: "2026-10-25T00:00:00+08:00",
  },

  {
    id: 9,
    title: "2026 ACER COLORFEST ELECTRIC AI NIGHTRUN",
    subtitle: "2026",
    date: "TBC 2026",
    location: "PHILIPPINES",
    category: "ELECTRIC NIGHT RUN",
    image: "/images/electric-1.jpg",
  },
];

/* =========================================================
   HOMEPAGE UPCOMING EVENT LOGIC
========================================================= */

const homepageUpcomingEventIds = [2, 7, 8];

function isEventUpcoming(event: EventItem) {
  if (event.date.startsWith("TBC")) {
    return homepageUpcomingEventIds.includes(event.id);
  }

  const eventDate = new Date(event.date);

  if (Number.isNaN(eventDate.getTime())) {
    return false;
  }

  eventDate.setHours(23, 59, 59, 999);

  const today = new Date();

  return eventDate >= today;
}

const upcomingEvents = allEvents.filter(isEventUpcoming);

const visibleEvents = 4;

/* =========================================================
   HOMEPAGE
========================================================= */

export default function HomePage() {
  const [eventStart, setEventStart] = useState(0);

  const [eventDirection, setEventDirection] = useState<
    "next" | "previous"
  >("next");

  const [isAnimating, setIsAnimating] = useState(false);

  const canGoNext =
    eventStart + visibleEvents < upcomingEvents.length;

  const canGoPrevious = eventStart > 0;

  const nextEvents = () => {
    if (!canGoNext || isAnimating) return;

    setEventDirection("next");
    setIsAnimating(true);

    setTimeout(() => {
      setEventStart((current) =>
        Math.min(
          current + visibleEvents,
          Math.max(upcomingEvents.length - visibleEvents, 0)
        )
      );

      setIsAnimating(false);
    }, 350);
  };

  const previousEvents = () => {
    if (!canGoPrevious || isAnimating) return;

    setEventDirection("previous");
    setIsAnimating(true);

    setTimeout(() => {
      setEventStart((current) => Math.max(current - visibleEvents, 0));

      setIsAnimating(false);
    }, 350);
  };

  const displayedEvents = upcomingEvents.slice(
    eventStart,
    eventStart + visibleEvents
  );

  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-black">
      <Header />

      {/* =========================================================
          HERO
      ========================================================= */}

      <section className="relative overflow-hidden bg-black">
        <div className="grid min-h-[470px] grid-cols-1 lg:grid-cols-[42%_58%]">

          {/* HERO COPY */}

          <div className="relative z-10 flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-[5.2vw] lg:py-16">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-[4px] w-9 bg-[#FFD400]" />

              <span className="text-[11px] font-black uppercase tracking-[0.18em] text-white">
                WE ARE HYVESPORTS
              </span>
            </div>

            <h1 className="max-w-[760px] text-[52px] font-black uppercase leading-[0.84] tracking-[-0.055em] text-white sm:text-[68px] md:text-[76px] lg:text-[clamp(70px,5.2vw,96px)]">
              WE CREATE
              <br />

              <span className="text-[#FFD400]">
                UNFORGETTABLE
              </span>

              <br />

              EXPERIENCES
            </h1>

            <p className="mt-7 max-w-[620px] text-[15px] font-medium leading-7 text-white sm:text-[16px]">
              We are a leading sports event management company in the
              Philippines. We build, manage, and deliver world-class sporting
              events that inspire communities and elevate brands.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/events"
                className="bg-[#FFD400] px-9 py-5 text-[11px] font-black uppercase text-black transition-all hover:bg-white"
              >
                EXPLORE EVENTS
                <span className="ml-5">→</span>
              </Link>

              <Link
                href="/partner-with-us"
                className="border border-[#FFD400] px-9 py-5 text-[11px] font-black uppercase text-white transition-all hover:bg-[#FFD400] hover:text-black"
              >
                PARTNER WITH US
                <span className="ml-5">→</span>
              </Link>
            </div>

            {/* TRUSTED BRANDS */}

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <span className="text-[10px] font-black uppercase tracking-[0.15em] text-white/70">
                TRUSTED BY
              </span>

              <span className="text-[13px] font-black text-white">
                Garmin
              </span>

              <span className="text-[13px] font-black text-white">
                Yakult
              </span>

              <span className="text-[13px] font-black text-white">
                SM
              </span>

              <span className="text-[13px] font-black text-white">
                Nike
              </span>

              <span className="text-[13px] font-black text-white">
                PUMA
              </span>

              <span className="text-[13px] font-black text-white">
                Ayala
              </span>

              <span className="text-[13px] font-black text-white">
                BGC
              </span>
            </div>
          </div>

          {/* HERO RUNNING IMAGE */}

          <div className="relative min-h-[380px] overflow-hidden bg-black lg:min-h-0">
            <img
              src="/images/home-hero-running.png"
              alt="Runners competing in a sports event"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-black/25" />

            <div className="absolute right-[8%] top-[-10%] h-[700px] w-[90px] rotate-[20deg] bg-[#FFD400]/20" />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_50%,rgba(255,212,0,0.12),transparent_45%)]" />
          </div>
        </div>

        {/* HERO STATS */}

        <div className="absolute bottom-0 right-0 hidden w-[330px] border-l border-white/10 bg-black/90 lg:block xl:w-[360px]">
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
      </section>

      {/* =========================================================
          UPCOMING EVENTS
      ========================================================= */}

      <section className="relative overflow-hidden bg-white py-12 sm:py-14 lg:py-16">

        {/* BACKGROUND TEXTURE */}

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                0deg,
                rgba(0,0,0,0.035) 0px,
                rgba(0,0,0,0.035) 1px,
                transparent 1px,
                transparent 9px
              ),
              repeating-linear-gradient(
                90deg,
                rgba(0,0,0,0.025) 0px,
                rgba(0,0,0,0.025) 1px,
                transparent 1px,
                transparent 9px
              )
            `,
          }}
        />

        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage: `
              radial-gradient(
                circle at 15% 20%,
                rgba(0,0,0,0.045) 0px,
                transparent 2px
              ),
              radial-gradient(
                circle at 80% 70%,
                rgba(0,0,0,0.035) 0px,
                transparent 2px
              ),
              radial-gradient(
                circle at 50% 40%,
                rgba(255,212,0,0.055) 0px,
                transparent 180px
              )
            `,
            backgroundSize: "18px 18px, 23px 23px, 100% 100%",
          }}
        />

        <div className="pointer-events-none absolute -right-32 top-[-180px] h-[500px] w-[180px] rotate-[18deg] bg-[#FFD400]/[0.035]" />

        <div className="relative z-10 mx-auto w-full px-6 sm:px-8 lg:px-[5.2vw]">

          {/* SECTION HEADER */}

          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="h-[4px] w-9 bg-[#FFD400]" />

              <h2 className="text-[18px] font-black uppercase tracking-[0.03em] text-black sm:text-[20px]">
                UPCOMING EVENTS
              </h2>
            </div>

            <Link
              href="/events"
              className="hidden text-[11px] font-black uppercase tracking-[0.05em] text-black transition-colors hover:text-[#FFD400] sm:block"
            >
              VIEW ALL EVENTS
              <span className="ml-4 text-[#FFD400]">→</span>
            </Link>
          </div>

          {/* EVENT CAROUSEL */}

          <div className="relative">
            <div className="overflow-hidden">
              <div
                className={`grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 ${
                  isAnimating
                    ? eventDirection === "next"
                      ? "animate-events-next"
                      : "animate-events-previous"
                    : ""
                }`}
              >
                {displayedEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                  />
                ))}
              </div>
            </div>

            {/* RIGHT ARROW */}

            {canGoNext && (
              <button
                type="button"
                onClick={nextEvents}
                aria-label="Next events"
                className="absolute -right-5 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-black bg-black text-2xl font-bold text-white shadow-lg transition-all hover:bg-[#FFD400] hover:text-black xl:flex"
              >
                →
              </button>
            )}

            {/* LEFT ARROW */}

            {canGoPrevious && (
              <button
                type="button"
                onClick={previousEvents}
                aria-label="Previous events"
                className="absolute -left-5 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-black bg-black text-2xl font-bold text-white shadow-lg transition-all hover:bg-[#FFD400] hover:text-black xl:flex"
              >
                ←
              </button>
            )}
          </div>

          {/* MOBILE ARROWS */}

          <div className="mt-6 flex justify-end gap-2 xl:hidden">
            <button
              type="button"
              onClick={previousEvents}
              disabled={!canGoPrevious}
              aria-label="Previous events"
              className={`flex h-11 w-11 items-center justify-center border border-black text-lg font-bold ${
                canGoPrevious
                  ? "bg-black text-white hover:bg-[#FFD400] hover:text-black"
                  : "cursor-not-allowed bg-white text-black/20"
              }`}
            >
              ←
            </button>

            <button
              type="button"
              onClick={nextEvents}
              disabled={!canGoNext}
              aria-label="Next events"
              className={`flex h-11 w-11 items-center justify-center border border-black text-lg font-bold ${
                canGoNext
                  ? "bg-black text-white hover:bg-[#FFD400] hover:text-black"
                  : "cursor-not-allowed bg-white text-black/20"
              }`}
            >
              →
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================
          WHO WE ARE
      ========================================================= */}

      <section className="bg-black py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full px-6 sm:px-8 lg:px-[5.2vw]">
          <div className="grid gap-12 lg:grid-cols-[260px_1fr_1fr] lg:gap-20">

            {/* TITLE */}

            <div>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-[4px] w-9 bg-[#FFD400]" />

                <span className="text-[10px] font-black uppercase tracking-[0.16em] text-white">
                  WHO WE ARE
                </span>
              </div>

              <h2 className="text-[40px] font-black uppercase leading-[0.88] tracking-[-0.04em] text-white sm:text-[46px]">
                BUILT ON
                <br />

                <span className="text-[#FFD400]">
                  PASSION.
                </span>

                <br />

                DRIVEN BY
                <br />

                <span className="text-[#FFD400]">
                  EXCELLENCE.
                </span>
              </h2>
            </div>

            {/* DESCRIPTION */}

            <div>
              <p className="max-w-[620px] text-[15px] font-medium leading-7 text-white sm:text-[16px]">
                HyveSports is founded with a passion for sport and a vision to
                create meaningful experiences. From concept to finish, we
                deliver events that leave a lasting impact.
              </p>

              <Link
                href="/about-us"
                className="mt-7 inline-block text-[11px] font-black uppercase text-[#FFD400] hover:text-white"
              >
                LEARN MORE ABOUT US
                <span className="ml-3">→</span>
              </Link>
            </div>

            {/* FEATURES */}

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:grid-cols-1">
              <FeatureItem
                title="EXPERT TEAM"
                description="Experienced professionals dedicated to excellence."
              />

              <FeatureItem
                title="END-TO-END SERVICE"
                description="From planning to execution, we have you covered."
              />

              <FeatureItem
                title="COMMUNITY FOCUSED"
                description="We create events that bring people together."
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FOOTER
      ========================================================= */}

      <footer className="border-t border-white/10 bg-black py-8">
        <div className="mx-auto flex w-full flex-col gap-6 px-6 sm:px-8 lg:px-[5.2vw]">

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

            {/* COPYRIGHT */}

            <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-white/70">
              © 2026 HYVESPORTS. ALL RIGHTS RESERVED.
            </p>

            {/* SOCIAL LINKS */}

            <div className="flex items-center gap-3">
              <span className="mr-2 text-[8px] font-black uppercase tracking-[0.12em] text-white/40">
                FOLLOW US
              </span>

              {/* FACEBOOK */}

              <a
                href="https://www.facebook.com/share/1HXvgRqaTr/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HyveSports Facebook"
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-white transition-all hover:border-[#FFD400] hover:bg-[#FFD400] hover:text-black"
              >
                <FacebookIcon />
              </a>

              {/* INSTAGRAM */}

              <a
                href="https://www.instagram.com/hyvesportsph?igsi=ZHh0emFhNnpkZGRh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HyveSports Instagram"
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-white transition-all hover:border-[#FFD400] hover:bg-[#FFD400] hover:text-black"
              >
                <InstagramIcon />
              </a>

              {/* YOUTUBE */}

              <a
                href="https://www.youtube.com/@HYVESportsPh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HyveSports YouTube"
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-white transition-all hover:border-[#FFD400] hover:bg-[#FFD400] hover:text-black"
              >
                <YoutubeIcon />
              </a>
            </div>

            {/* FOOTER LINKS */}

            <div className="flex gap-5">
              <Link
                href="/contact"
                className="text-[10px] font-bold uppercase text-white hover:text-[#FFD400]"
              >
                CONTACT
              </Link>

              <Link
                href="/partner-with-us"
                className="text-[10px] font-bold uppercase text-white hover:text-[#FFD400]"
              >
                PARTNER WITH US
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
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
    <div className="flex items-center gap-5 border-b border-white/10 px-7 py-6 last:border-b-0">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/20 text-[18px] text-[#FFD400]">
        ✦
      </div>

      <div>
        <div className="text-[30px] font-black leading-none text-[#FFD400]">
          {number}
        </div>

        <div className="mt-2 text-[8px] font-black uppercase tracking-[0.1em] text-white">
          {label}
        </div>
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
      className="group block overflow-hidden border border-black/10 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-[#FFD400] hover:shadow-[0_18px_40px_rgba(0,0,0,0.14)]"
    >
      {/* IMAGE */}

      <div className="relative h-[285px] overflow-hidden bg-black sm:h-[300px] lg:h-[300px]">
        <img
          src={event.image}
          alt={event.title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

        <div className="absolute -right-12 top-0 h-[300px] w-[65px] rotate-[18deg] bg-[#FFD400]/20" />

        {/* OFFICIAL */}

        <div className="absolute left-4 top-4 z-10 bg-black px-3 py-2">
          <span className="text-[8px] font-black uppercase tracking-[0.08em] text-[#FFD400]">
            OFFICIAL
          </span>
        </div>

        {/* CALENDAR */}

        <div className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-[#FFD400]/70 bg-black/70 text-[#FFD400]">
          <CalendarIcon />
        </div>

        {/* EVENT TITLE */}

        <div className="absolute bottom-5 left-5 right-5 z-10">
          <span className="mb-2 inline-block bg-[#FFD400] px-2.5 py-1.5 text-[8px] font-black uppercase text-black">
            {event.category.split(" • ")[0]}
          </span>

          <h3 className="text-[25px] font-black uppercase leading-[0.88] tracking-[-0.03em] text-white">
            {event.title}
          </h3>

          <p className="mt-2 text-[10px] font-black uppercase text-[#FFD400]">
            {event.subtitle}
          </p>
        </div>
      </div>

      {/* COUNTDOWN TIMER */}

      <CountdownTimer targetDate={event.targetDate} />

      {/* CARD INFORMATION */}

      <div
        className="p-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.018) 1px, transparent 1px)",
          backgroundSize: "100% 8px",
        }}
      >
        {/* DATE / LOCATION */}

        <div className="flex gap-4 border-b border-black/10 pb-5">

          {/* DATE */}

          <div className="flex h-[68px] w-[56px] shrink-0 flex-col items-center justify-center border border-black/15">
            <span className="text-[8px] font-black uppercase text-black/60">
              {event.date.split(" ")[0]}
            </span>

            <span className="text-[20px] font-black leading-none text-black">
              {event.date.split(" ")[1] || "—"}
            </span>

            <span className="text-[7px] font-black text-black/50">
              {event.date.split(" ")[2] || "2026"}
            </span>
          </div>

          {/* LOCATION */}

          <div className="pt-1">
            <p className="text-[9px] font-black uppercase leading-5 text-black">
              ● {event.location}
            </p>

            <p className="mt-1 text-[9px] font-black uppercase leading-5 text-black/70">
              {event.category}
            </p>
          </div>
        </div>

        {/* TITLE */}

        <h4 className="mt-5 text-[11px] font-black uppercase leading-5 text-black">
          {event.title}
        </h4>

        {/* DESCRIPTION */}

        <p className="mt-2 line-clamp-3 text-[10px] leading-5 text-black/60">
          Official HyveSports event. Discover the event details, schedule,
          location, and registration information.
        </p>

        {/* BUTTON */}

        <div className="mt-5 flex w-full items-center justify-center border border-black px-4 py-3.5 text-[10px] font-black uppercase text-black transition-all group-hover:bg-black group-hover:text-white">
          VIEW EVENT

          <span className="ml-4 text-[#D4AF00]">
            →
          </span>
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
  targetDate?: string;
}) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    if (!targetDate) return;

    const calculateTimeLeft = () => {
      const difference =
        new Date(targetDate).getTime() -
        new Date().getTime();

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

    const timer = setInterval(
      calculateTimeLeft,
      1000
    );

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!targetDate) {
    return null;
  }

  return (
    <div className="border-b border-black/10 bg-black px-4 py-4">
      <p className="mb-3 text-center text-[8px] font-black uppercase tracking-[0.12em] text-[#FFD400]">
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
    <div className="text-center">
      <div className="text-[18px] font-black leading-none text-white">
        {String(value).padStart(2, "0")}
      </div>

      <div className="mt-1 text-[7px] font-black uppercase tracking-[0.08em] text-white/60">
        {label}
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
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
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

/* =========================================================
   FEATURE ITEM
========================================================= */

function FeatureItem({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4 border-b border-white/10 pb-5 last:border-b-0">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#FFD400] text-[#FFD400]">
        ✦
      </div>

      <div>
        <h3 className="text-[11px] font-black uppercase text-white">
          {title}
        </h3>

        <p className="mt-1 text-[10px] leading-5 text-white/70">
          {description}
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   SOCIAL ICONS
========================================================= */

function FacebookIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M14 8h3V4h-3c-3.31 0-5 1.69-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9c0-.67.33-1 1-1z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
      />

      <circle
        cx="12"
        cy="12"
        r="4"
      />

      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.5 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  );
}