"use client";

import Link from "next/link";
import Header from "@/components/Header";
import { useEffect, useState } from "react";

type EventItem = {
  id: number;
  title: string;
  year: string;
  status: "UPCOMING" | "COMPLETED";
  targetDate?: string;
  month: string;
  day: string;
  location: string;
  distance: string;
  category: string;
  description: string;
  image: string;
  gallery?: string[];
  registerUrl?: string;
  websiteUrl?: string;
  appUrl?: string;
  youtubeUrl?: string;
  time?: string;
  extraTitle?: string;
  extraText?: string;
  highlights?: string[];
};

const events: EventItem[] = [
  {
    id: 1,
    title: "WATSONS X UNILAB SHARE THE ALAGA RUN",
    year: "2026",
    status: "COMPLETED",
    month: "FEB",
    day: "22",
    location: "SM MOA COMPLEX, PASAY CITY",
    distance: "1K · 3K · 5K · 10K",
    category: "RUNNING",
    description:
      "The Watsons x Unilab Share the Alaga Run 2026 is more than just a fun run — it is a celebration of care, wellness, and community spirit.",
    image: "/images/watsons-p1.jpg",
    gallery: [
      "/images/watsons-p1.jpg",
      "/images/watsons-p2.jpg",
      "/images/watsons-p3.jpg",
      "/images/watsons-p4.jpg",
    ],
    registerUrl:
      "https://registration.hyvesport.com/register/watsons-x-unilab-share-the-alaga-run-2026",
    appUrl:
      "https://watsonsph.onelink.me/MHru/UnilabAlagaRun2026",
    time: "3:30 AM",
    extraTitle: "WHY JOIN?",
    extraText:
      "Support a meaningful cause that promotes health, wellness, and togetherness. Enjoy a fun and active day with friends, family, and fellow runners, and take home wellness essentials and exclusive partner gifts.",
    highlights: [
      "February 22, 2026",
      "SM MOA Complex, Pasay City",
      "1K | 3K | 5K | 10K",
      "Assembly Time: 3:30 AM",
      "Health & Wellness Expo",
      "Finish Line Celebration",
    ],
  },

  {
    id: 2,
    title: "THE MUSIC RUN BY ACER | INTEL",
    year: "2026",
    status: "UPCOMING",
    targetDate: "2026-09-13T00:00:00+08:00",
    month: "SEP",
    day: "13",
    location: "SM MOA COMPLEX, PASAY CITY",
    distance: "10K · 5K · 5K PARTY PACE",
    category: "RUNNING",
    description:
      "The Music Run returns to Manila as a sunrise edition on September 13, 2026, at the SM MOA Complex. Take on the Sound Track run course at first light, filled with heart-pumping beats and a high-energy finish-line party.",
    image: "/images/tmr-p1.jpg",
    gallery: [
      "/images/tmr-p1.jpg",
      "/images/tmr-p2.jpg",
      "/images/tmr-p3.jpg",
      "/images/tmr-p4.jpg",
    ],
    registerUrl:
      "https://raceonic.com/sites/the-music-run-volume-2",
    youtubeUrl:
      "https://www.youtube.com/embed/m0LnNAhkm-A",
    time: "3:30 AM",
    extraTitle: "WHY JOIN?",
    extraText:
      "Experience a run unlike any other, where every step moves to the beat. Enjoy music throughout the route, exciting brand experiences, festival activities, and a high-energy finish-line celebration — all presented by Acer.",
    highlights: [
      "September 13, 2026",
      "SM MOA Complex, Pasay City",
      "Event Time: 3:30 AM",
      "10K | 5K | 5K Party Pace",
      "Sunrise Edition",
      "Sound Track Run Course",
      "Morning Finish Line Party",
      "Global Music Run Experience",
    ],
  },

  {
    id: 3,
    title: "TRIFACTOR ASIA SERIES - PHILIPPINES",
    year: "2026",
    status: "COMPLETED",
    month: "TBC",
    day: "TBC",
    location: "NEW CLARK CITY / CLARK",
    distance: "TRIATHLON · RUN",
    category: "MULTISPORT",
    description:
      "The TRIFACTOR ASIA Series - Philippines is more than just a race — it is a celebration of endurance, determination, and the growing multisport community in the Philippines.",
    image: "/images/tri-p4.jpg",
    gallery: [
      "/images/tri-p4.jpg",
      "/images/tri-2.jpg",
      "/images/tri-3.jpg",
    ],
    registerUrl:
      "https://registration.hyvesport.com/register/trifactor-asia-series-philippines-2026",
    websiteUrl:
      "https://trifactor.asia/project/trifactor-philippines-2026/",
    extraTitle: "GET TO KNOW TRIFACTOR PH",
    extraText:
      "As part of the renowned TRIFACTOR Asia race series, TRIFACTOR Philippines brings together athletes from across the region for a world-class multisport experience that inspires individuals to push beyond limits while embracing the spirit of camaraderie and achievement.",
    highlights: [
      "Triathlon",
      "Run",
      "Swim",
      "Bike",
      "New Clark City",
      "Clark Freeport",
      "Athletes of all levels",
    ],
  },

  {
    id: 4,
    title: "AWR ASIA SHINE",
    year: "2026",
    status: "COMPLETED",
    month: "TBC",
    day: "TBC",
    location: "ASIA",
    distance: "WOMEN'S RUNNING SERIES",
    category: "WOMEN'S RUNNING",
    description:
      "The AWR Asia Series is the premier women’s running series celebrating strength, resilience, and sisterhood across Asia. Four iconic races. One powerful movement.",
    image: "/images/awr-1.jpg",
    gallery: ["/images/awr-1.jpg"],
    websiteUrl: "https://www.awrasiaseries.com/",
    extraTitle: "A SERIES FOR WOMEN",
    extraText:
      "Strong. Fearless. Unstoppable. The AWR Asia Series is the premier women’s running series celebrating strength, resilience, and sisterhood across Asia.",
    highlights: [
      "A Series for Women",
      "Strong",
      "Fearless",
      "Unstoppable",
      "Four Iconic Races",
      "One Powerful Movement",
    ],
  },

  {
    id: 5,
    title: "COLORFEST",
    year: "2026",
    status: "COMPLETED",
    month: "TBC",
    day: "TBC",
    location: "PHILIPPINES",
    distance: "FUN RUN",
    category: "RUNNING",
    description:
      "Changing how fun runs should be — SUPER FUN! ColorFest adds exciting color stations along the route and finishes with a Color Festival Celebration.",
    image: "/images/colorfest-p1.jpg",
    gallery: ["/images/color-1.jpg"],
    websiteUrl: "https://colorfest.asia/",
    extraTitle: "SUPER FUN",
    extraText:
      "Instead of your normal fun run, ColorFest adds a twist with color stations along the route that create a euphoric experience with friends, colleagues, and fellow runners. The celebration continues at the finish line with music, dancing, and a Color Festival.",
    highlights: [
      "Color Stations",
      "Fun Run",
      "Color Festival Celebration",
      "Music",
      "DJ",
      "Community Experience",
    ],
  },

  {
    id: 6,
    title: "PHILIPPINE FLAG FOOTBALL",
    year: "2026",
    status: "COMPLETED",
    month: "TBC",
    day: "TBC",
    location: "PHILIPPINES",
    distance: "FLAG FOOTBALL",
    category: "SPORTS",
    description:
      "PFFA is home to the most-participated flag football events in the Philippines — gathering athletes from all over the world to come together, compete, and connect as we grow the sport we all love.",
    image: "/images/mfl-p1.jpg",
    gallery: ["/images/mfl-p1.jpg"],
    websiteUrl: "https://flagfootballph.com/",
    extraTitle: "PHILIPPINE FLAG FOOTBALL ASSOCIATION",
    extraText:
      "PFFA is home to the most-participated flag football events in the Philippines, bringing athletes together to compete, connect, and help grow the sport we all love.",
    highlights: [
      "Flag Football",
      "Athletes from around the world",
      "Competition",
      "Community",
      "Sports Development",
    ],
  },

  {
    id: 7,
    title: "YAKULT 10-MILER",
    year: "2026",
    status: "UPCOMING",
    targetDate: "2026-10-18T00:00:00+08:00",
    month: "OCT",
    day: "18",
    location: "MANILA",
    distance: "10-MILER",
    category: "RUNNING",
    description:
      "Experience the Ultimate 34th Yakult 10-Miler Adventure! Run iconic distances, push your limits, and be part of the legacy.",
    image: "/images/yakult-1.jpg",
    gallery: ["/images/yakult-1.jpg"],
    registerUrl:
      "https://registration.yakult10miler.com/events",
    websiteUrl: "https://yakult10miler.com/",
    extraTitle: "THE 34TH YAKULT 10-MILER",
    extraText:
      "Run iconic distances. Push your limits. Be part of the legacy. The Yakult 10-Miler brings the running community together across Davao, Cebu, and Manila.",
    highlights: [
      "34th Yakult 10-Miler",
      "Davao",
      "Cebu",
      "Manila",
      "10-Miler",
    ],
  },

  {
    id: 8,
    title: "GARMIN RUN MARATHON SERIES - PHILIPPINES",
    year: "2026",
    status: "UPCOMING",
    targetDate: "2026-10-25T00:00:00+08:00",
    month: "OCT",
    day: "25",
    location: "SM MOA COMPLEX, PASAY CITY",
    distance: "5K · 10K · 21K",
    category: "RUNNING",
    description:
      "Following the successful expansion of the Garmin Run Series into a global stage, the event makes its highly anticipated return to the Philippines in 2026 as part of the Garmin Run Marathon Series.",
    image: "/images/garmin-1.jpg",
    gallery: [
      "/images/garmin-1.jpg",
      "/images/price-garmin-1.jpg",
      "/images/price-garmin-2.jpg",
      "/images/price-garmin-3.jpg",
      "/images/garmin-2.jpg",
    ],
    registerUrl:
      "https://registration.hyvesport.com/register/2026-garmin-run-marathon-series-philippines",
    extraTitle: "FROM ZERO TO HERO",
    extraText:
      "The Garmin Run Marathon Series Philippines is more than a race; it is a celebration of personal progress, global connection, and the relentless drive to push limits.",
    highlights: [
      "October 25, 2026",
      "SM MOA Complex, Pasay City",
      "5K",
      "10K",
      "21K",
      "Early Bird Rate",
      "Regular Rate",
      "Last Chance Rate",
      "From Zero to Hero",
    ],
  },

  {
    id: 9,
    title: "2026 ACER COLORFEST ELECTRIC AI NIGHTRUN",
    year: "2026",
    status: "COMPLETED",
    month: "TBC",
    day: "TBC",
    location: "PHILIPPINES",
    distance: "ELECTRIC NIGHT RUN",
    category: "RUNNING",
    description:
      "Get ready to light up the night at the most electrifying fun run experience of the year! Running, music, neon lights, and festival energy come together for one unforgettable evening.",
    image: "/images/electric-1.jpg",
    gallery: ["/images/electric-1.jpg"],
    websiteUrl:
      "https://colorfest.asia/electric-nightrun-2026",
    extraTitle: "LIGHT UP THE NIGHT",
    extraText:
      "The 2026 Acer ColorFest Electric AI Night Run brings together running, music, neon lights, and festival energy for an electrifying night-time experience.",
    highlights: [
      "Electric Night Run",
      "Acer",
      "ColorFest",
      "Music",
      "Neon Lights",
      "Festival Energy",
    ],
  },
];

/* =========================================================
   TABS
========================================================= */

const tabs = [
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

  if (!targetDate) return null;

  return (
    <div className="relative overflow-hidden border-b border-white/10 bg-black px-4 py-4">

      <div className="absolute left-0 top-0 h-full w-1 bg-[#FFD400]" />

      <p className="mb-3 text-center text-[8px] font-black uppercase tracking-[0.2em] text-[#FFD400]">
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
    <div className="border border-white/15 bg-[#111] px-2 py-2 text-center">

      <div className="text-[18px] font-black leading-none tracking-[-0.04em] text-white sm:text-[20px]">
        {String(value).padStart(2, "0")}
      </div>

      <div className="mt-1 text-[6px] font-black uppercase tracking-[0.12em] text-white/50">
        {label}
      </div>

    </div>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function EventsPage() {
  const [activeTab, setActiveTab] =
    useState("UPCOMING EVENTS");

  const [selectedEvent, setSelectedEvent] =
    useState<EventItem | null>(null);

  const [slideDirection, setSlideDirection] =
    useState<"left" | "right">("left");

  const [visibleStart, setVisibleStart] =
    useState(0);

  const filteredEvents = events.filter(
    (event) => {
      if (activeTab === "UPCOMING EVENTS") {
        return event.status === "UPCOMING";
      }

      if (activeTab === "COMPLETED EVENTS") {
        return event.status === "COMPLETED";
      }

      return true;
    }
  );

  const visibleEvents = filteredEvents.slice(
    visibleStart,
    visibleStart + 4
  );

  const canGoNext =
    visibleStart + 4 < filteredEvents.length;

  const canGoPrevious =
    visibleStart > 0;

  const goNext = () => {
    if (!canGoNext) return;

    setSlideDirection("left");

    setVisibleStart(
      (current) => current + 1
    );
  };

  const goPrevious = () => {
    if (!canGoPrevious) return;

    setSlideDirection("right");

    setVisibleStart(
      (current) => current - 1
    );
  };

  const openEvent = (event: EventItem) => {
    setSelectedEvent(event);
  };

  const closeEvent = () => {
    setSelectedEvent(null);
  };

  useEffect(() => {
    if (!selectedEvent) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedEvent]);

  return (
    <main className="min-h-screen bg-white text-black">

      <Header />

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="relative overflow-hidden bg-black">

        <div className="mx-auto grid min-h-[460px] max-w-[1600px] grid-cols-1 lg:min-h-[540px] lg:grid-cols-[42%_58%]">

          <div className="relative z-10 flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-16 xl:px-20">

            <div className="mb-5 flex items-center gap-3">

              <span className="h-[3px] w-7 bg-[#FFD400]" />

              <span className="text-[10px] font-black uppercase tracking-[0.16em] text-white">
                WE ARE HYVESPORTS
              </span>

            </div>

            <h1 className="max-w-[800px] text-[52px] font-black uppercase leading-[0.86] tracking-[-0.05em] text-white sm:text-[68px] lg:text-[84px] xl:text-[96px]">

              OUR{" "}

              <span className="text-[#FFD400]">
                EVENTS
              </span>

            </h1>

            <p className="mt-7 max-w-[680px] text-base leading-7 text-white sm:text-lg">
              From exhilarating fun runs to endurance
              challenges, we create unforgettable sporting
              experiences that bring people together.
            </p>

            <div className="mt-7">

              <Link
                href="#events"
                className="inline-flex bg-white px-8 py-5 text-[11px] font-black uppercase text-black transition-all hover:bg-[#FFD400]"
              >
                EXPLORE EVENTS

                <span className="ml-5 text-[#D4AF00]">
                  →
                </span>

              </Link>

            </div>

          </div>

          <div className="relative min-h-[300px] overflow-hidden border-l border-white/5 bg-[#111]">

            <img
              src="/images/running-banner.png"
              alt="Runners participating in a race"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/35" />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,212,0,0.12),transparent_45%)]" />

            <div className="absolute right-[10%] top-0 h-full w-[80px] -skew-x-[18deg] bg-[#FFD400]/[0.08]" />

          </div>

        </div>

      </section>

      {/* =====================================================
          EVENTS
      ====================================================== */}

      <section
        id="events"
        className="relative overflow-hidden bg-[#f1f1ef] py-16 sm:py-20 lg:py-24"
      >

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-[-120px] h-[620px] w-[260px] rotate-[18deg] bg-black/[0.05]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-[180px] h-[700px] w-[320px] -rotate-[18deg] bg-black/[0.05]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-[90px] h-[12px] w-[260px] rotate-[-28deg] bg-[#FFD400]/70"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 bottom-[180px] h-[10px] w-[240px] rotate-[-28deg] bg-[#FFD400]/40"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[4%] top-[80px] h-[130px] w-[130px] opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(0,0,0,0.22) 1px, transparent 1px)",
            backgroundSize: "10px 10px",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[100px] left-[3%] h-[120px] w-[120px] opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,212,0,0.9) 1px, transparent 1px)",
            backgroundSize: "9px 9px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1560px] px-5 sm:px-8 lg:px-10 xl:px-12">

          {/* TABS */}

          <div className="mb-10 flex flex-col justify-between gap-7 lg:mb-12 lg:flex-row lg:items-end">

            <div className="flex flex-wrap gap-10">

              {tabs.map((tab) => {

                const isActive =
                  activeTab === tab;

                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab);
                      setVisibleStart(0);
                    }}
                    className={`relative pb-3 text-[11px] font-black uppercase tracking-[0.02em] transition-colors ${
                      isActive
                        ? "text-black"
                        : "text-black/60 hover:text-black"
                    }`}
                  >
                    {tab}

                    {isActive && (
                      <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[#FFD400]" />
                    )}

                  </button>
                );

              })}

            </div>

          </div>

          {/* EVENT CARDS */}

          <div className="relative">

            <button
              type="button"
              onClick={goPrevious}
              disabled={!canGoPrevious}
              aria-label="Previous events"
              className={`absolute -left-7 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-black bg-white text-xl shadow-lg transition-all lg:flex ${
  canGoPrevious
    ? "text-black hover:bg-[#FFD400]"
    : "pointer-events-none opacity-20"
}`}
            >
              ←
            </button>

            <div className="overflow-hidden px-0 lg:px-1">

              <div
                key={`${activeTab}-${visibleStart}`}
                className={
                  slideDirection === "left"
                    ? "animate-events-slide-left"
                    : "animate-events-slide-right"
                }
              >

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                  {visibleEvents.length > 0 ? (
                    visibleEvents.map((event) => {

                      const isSelected =
                        selectedEvent?.id === event.id;

                      return (
                        <article
                          key={`${activeTab}-${event.id}`}
                          className={`group overflow-hidden border bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(0,0,0,0.12)] ${
                            isSelected
                              ? "border-black shadow-[0_0_0_2px_#000000]"
                              : "border-black/10"
                          }`}
                        >

                          {/* IMAGE */}

                          <div className="relative h-[340px] overflow-hidden bg-black sm:h-[370px] lg:h-[400px]">

                            <img
                              src={event.image}
                              alt={event.title}
                              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                            <div className="absolute left-4 top-4 z-10">

                              <span className="bg-black px-3 py-2 text-[7px] font-black uppercase tracking-[0.08em] text-[#FFD400]">
                                OFFICIAL
                              </span>

                            </div>

                            <div className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-white/70 bg-black/40 text-[#FFD400]">

                              <svg
                                width="19"
                                height="19"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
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
                                  y1="10"
                                  x2="21"
                                  y2="10"
                                />
                              </svg>

                            </div>

                            <div className="absolute bottom-[72px] left-4 z-10">

                              <span className="bg-[#FFD400] px-2 py-1 text-[7px] font-black uppercase text-black">
                                {event.category}
                              </span>

                            </div>

                            <div className="absolute bottom-5 left-4 right-4 z-10">

                              <h2 className="text-[24px] font-black uppercase leading-[0.92] tracking-[-0.035em] text-white sm:text-[26px]">
                                {event.title}
                              </h2>

                              <p className="mt-2 text-[9px] font-black uppercase text-[#FFD400]">
                                {event.year}
                              </p>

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

                          <div className="bg-white p-5 sm:p-6">

                            <div className="flex gap-4 border-b border-black/10 pb-4">

                              <div className="flex h-[54px] w-[45px] shrink-0 flex-col items-center justify-center border border-black/15">

                                <span className="text-[8px] font-black text-black">
                                  {event.month}
                                </span>

                                <span className="text-xl font-black leading-none text-black">
                                  {event.day}
                                </span>

                                <span className="text-[6px] font-black text-black/60">
                                  {event.year}
                                </span>

                              </div>

                              <div className="pt-1">

                                <p className="text-[8px] font-black uppercase leading-4 text-black">
                                  ● {event.location}
                                </p>

                                <p className="mt-1 text-[8px] font-black uppercase text-black">
                                  {event.distance}
                                </p>

                              </div>

                            </div>

                            <p className="mt-4 text-[10px] font-black uppercase text-black">
                              {event.title}
                            </p>

                            <p className="mt-3 line-clamp-4 text-[10px] leading-5 text-black/70 sm:text-[11px]">
                              {event.description}
                            </p>

                            <button
                              type="button"
                              onClick={() =>
                                openEvent(event)
                              }
                              className="mt-5 flex w-full items-center justify-center border border-black bg-white px-5 py-4 text-[10px] font-black uppercase text-black transition-all hover:bg-black hover:text-white"
                            >
                              VIEW DETAILS

                              <span className="ml-4 text-[#D4AF00]">
                                →
                              </span>

                            </button>

                          </div>

                        </article>
                      );

                    })
                  ) : (
                    <div className="col-span-full border border-black/10 bg-white px-6 py-16 text-center">

                      <p className="text-[12px] font-black uppercase text-black">
                        NO EVENTS AVAILABLE
                      </p>

                      <p className="mt-2 text-[10px] text-black/60">
                        There are currently no events under this category.
                      </p>

                    </div>
                  )}

                </div>

              </div>

            </div>

            <button
              type="button"
              onClick={goNext}
              disabled={!canGoNext}
              aria-label="Next events"
              className={`absolute -right-7 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-black bg-white text-xl shadow-lg transition-all lg:flex ${
  canGoNext
    ? "text-black hover:bg-[#FFD400]"
    : "pointer-events-none opacity-20"
}`}
            >
              →
            </button>

          </div>

          {/* NEWSLETTER */}

          <div className="mt-14 flex flex-col justify-between gap-8 bg-black p-7 sm:p-8 lg:flex-row lg:items-center lg:px-10 lg:py-9">

            <div>

              <h3 className="text-xl font-black uppercase text-white sm:text-2xl">
                STAY UPDATED!
              </h3>

              <p className="mt-1 text-[9px] text-white/70">
                Subscribe to the latest updates on our events and never miss a race.
              </p>

            </div>

            <div className="flex w-full max-w-[390px]">

              <input
                type="email"
                placeholder="Enter your email address"
                className="min-w-0 flex-1 bg-[#181818] px-4 py-3 text-[9px] text-white outline-none placeholder:text-white/50"
              />

              <button
                type="button"
                className="bg-[#FFD400] px-6 py-3 text-[9px] font-black uppercase text-black"
              >
                SUBSCRIBE
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          EVENT DETAILS SIDEBAR
      ====================================================== */}

      {selectedEvent && (

        <div className="fixed inset-0 z-[200]">

          {/* BACKDROP */}

          <button
            type="button"
            aria-label="Close event details"
            onClick={closeEvent}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* SIDEBAR */}

          <aside className="event-detail-panel absolute right-0 top-0 h-full w-full overflow-y-auto bg-black text-white shadow-2xl sm:w-[90%] lg:w-[720px]">

            {/* SIDEBAR HEADER */}

            <div className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-black px-5 py-4 lg:px-7">

              <button
                type="button"
                onClick={closeEvent}
                className="text-[10px] font-black uppercase text-white transition-colors hover:text-[#FFD400]"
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

            {/* SIDEBAR HERO */}

            <div className="relative bg-black">

              <div className="relative h-[280px] overflow-hidden lg:h-[360px]">

                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" />

                <div className="absolute right-[8%] top-0 h-full w-[70px] -skew-x-[18deg] bg-[#FFD400]/10" />

                <div className="absolute left-5 top-5 z-10 border border-[#FFD400] bg-black px-4 py-2 lg:left-7">

                  <span className="text-[8px] font-black uppercase tracking-[0.12em] text-[#FFD400]">
                    {selectedEvent.category}
                  </span>

                </div>

                <div className="absolute bottom-6 left-5 right-5 z-10 lg:left-7 lg:right-7">

                  <h2 className="text-3xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
                    {selectedEvent.title}
                  </h2>

                  <p className="mt-3 text-[10px] font-black uppercase text-[#FFD400]">
                    {selectedEvent.year}
                  </p>

                </div>

              </div>

            </div>

            {/* COUNTDOWN */}

            {selectedEvent.targetDate &&
              selectedEvent.status === "UPCOMING" && (
                <CountdownTimer
                  targetDate={selectedEvent.targetDate}
                />
              )}

            {/* SIDEBAR CONTENT */}

            <div className="bg-black px-5 py-8 lg:px-7 lg:py-10">

              {/* EVENT DETAILS */}

              <div>

                <div className="mb-4 flex items-center gap-3">

                  <span className="h-[3px] w-7 bg-[#FFD400]" />

                  <p className="text-[10px] font-black uppercase tracking-[0.15em] text-white">
                    EVENT DETAILS
                  </p>

                </div>

                <h3 className="text-2xl font-black uppercase leading-none text-white lg:text-3xl">
                  {selectedEvent.title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-white/75">
                  {selectedEvent.description}
                </p>

              </div>

              {/* DETAILS GRID */}

              <div className="mt-8 grid grid-cols-2 border border-white/15">

                <div className="border-b border-r border-white/15 p-4">

                  <p className="text-[8px] font-black uppercase text-white/40">
                    DATE
                  </p>

                  <p className="mt-2 text-[11px] font-black uppercase text-white">
                    {selectedEvent.month}{" "}
                    {selectedEvent.day},{" "}
                    {selectedEvent.year}
                  </p>

                </div>

                <div className="border-b border-white/15 p-4">

                  <p className="text-[8px] font-black uppercase text-white/40">
                    LOCATION
                  </p>

                  <p className="mt-2 text-[11px] font-black uppercase text-white">
                    {selectedEvent.location}
                  </p>

                </div>

                <div className="border-r border-white/15 p-4">

                  <p className="text-[8px] font-black uppercase text-white/40">
                    DISTANCE
                  </p>

                  <p className="mt-2 text-[11px] font-black uppercase text-white">
                    {selectedEvent.distance}
                  </p>

                </div>

                {selectedEvent.time && (

                  <div className="p-4">

                    <p className="text-[8px] font-black uppercase text-white/40">
                      EVENT TIME
                    </p>

                    <p className="mt-2 text-[11px] font-black uppercase text-white">
                      {selectedEvent.time}
                    </p>

                  </div>

                )}

              </div>

              {/* EVENT INFORMATION */}

              {selectedEvent.highlights &&
                selectedEvent.highlights.length > 0 && (

                  <div className="mt-10">

                    <div className="mb-5 flex items-center gap-3">

                      <span className="h-[3px] w-7 bg-[#FFD400]" />

                      <p className="text-[10px] font-black uppercase tracking-[0.15em] text-white">
                        EVENT INFORMATION
                      </p>

                    </div>

                    <div className="grid grid-cols-1 border-l border-t border-white/15 sm:grid-cols-2">

                      {selectedEvent.highlights.map(
                        (item) => (

                          <div
                            key={item}
                            className="border-b border-r border-white/15 p-4"
                          >

                            <div className="flex items-start gap-3">

                              <span className="mt-0.5 text-lg leading-none text-[#FFD400]">
                                +
                              </span>

                              <p className="text-[10px] font-black uppercase leading-5 text-white">
                                {item}
                              </p>

                            </div>

                          </div>

                        )
                      )}

                    </div>

                  </div>

                )}

              {/* EXTRA INFORMATION */}

              {selectedEvent.extraTitle &&
                selectedEvent.extraText && (

                  <div className="mt-10 border-t border-white/15 pt-8">

                    <div className="mb-5 flex items-center gap-3">

                      <span className="h-[3px] w-7 bg-[#FFD400]" />

                      <p className="text-[10px] font-black uppercase tracking-[0.15em] text-white">
                        {selectedEvent.extraTitle}
                      </p>

                    </div>

                    <p className="text-sm leading-7 text-white/75">
                      {selectedEvent.extraText}
                    </p>

                  </div>

                )}

              {/* YOUTUBE */}

              {selectedEvent.youtubeUrl && (

                <div className="mt-10">

                  <div className="mb-5 flex items-center gap-3">

                    <span className="h-[3px] w-7 bg-[#FFD400]" />

                    <p className="text-[10px] font-black uppercase tracking-[0.15em] text-white">
                      THE MUSIC RUN MANILA
                    </p>

                  </div>

                  <div className="relative aspect-video overflow-hidden border border-white/15 bg-black">

                    <iframe
                      src={selectedEvent.youtubeUrl}
                      title="The Music Run Manila"
                      className="absolute inset-0 h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />

                  </div>

                  <p className="mt-3 text-[10px] leading-5 text-white/60">
                    Watch what happened last May, then get ready to experience The Music Run Manila on September 13, 2026.
                  </p>

                </div>

              )}

              {/* EVENT MATERIALS */}

              {selectedEvent.gallery &&
                selectedEvent.gallery.length > 0 && (

                  <div className="mt-10">

                    <div className="mb-5 flex items-center gap-3">

                      <span className="h-[3px] w-7 bg-[#FFD400]" />

                   

                    </div>

                    <div className="space-y-4">

                      {selectedEvent.gallery.map(
                        (image) => (

                          <div
                            key={image}
                            className="overflow-hidden border border-white/15 bg-[#111]"
                          >

                            <img
                              src={image}
                              alt={selectedEvent.title}
                              className="h-auto w-full object-contain"
                            />

                          </div>

                        )
                      )}

                    </div>

                  </div>

                )}

              {/* WATSONS APP */}

              {selectedEvent.appUrl && (

                <div className="mt-10 border-2 border-[#FFD400] bg-[#FFD400] p-5">

                  <p className="text-[9px] font-black uppercase tracking-[0.12em] text-black">
                    IMPORTANT
                  </p>

                  <h3 className="mt-2 text-lg font-black uppercase leading-none text-black">
                    DOWNLOAD THE WATSONS APP
                  </h3>

                  <p className="mt-3 text-[10px] leading-5 text-black">
                    To get your free race kit, please download the Watsons app.
                  </p>

                  <a
                    href={selectedEvent.appUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex bg-black px-5 py-3 text-[9px] font-black uppercase text-white transition-colors hover:bg-white hover:text-black"
                  >
                    DOWNLOAD WATSONS APP

                    <span className="ml-4 text-[#FFD400]">
                      →
                    </span>

                  </a>

                </div>

              )}

              {/* ACTION BUTTONS */}

              <div className="mt-10 space-y-3">

                {selectedEvent.registerUrl && (

                  <a
                    href={selectedEvent.registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center bg-[#FFD400] px-6 py-5 text-[10px] font-black uppercase text-black transition-all hover:bg-white"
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
                    className="flex w-full items-center justify-center border border-white/40 bg-transparent px-6 py-5 text-[10px] font-black uppercase text-white transition-all hover:border-[#FFD400] hover:bg-[#FFD400] hover:text-black"
                  >
                    VISIT OFFICIAL WEBSITE

                    <span className="ml-4 text-[#FFD400]">
                      →
                    </span>

                  </a>

                )}

              </div>

              {/* BACK BUTTON */}

              <button
                type="button"
                onClick={closeEvent}
                className="mt-4 w-full border border-white/30 px-6 py-4 text-[10px] font-black uppercase text-white transition-all hover:border-white hover:bg-white hover:text-black"
              >
                ← BACK TO ALL EVENTS
              </button>

            </div>

          </aside>

        </div>

      )}

      {/* =====================================================
          ANIMATIONS
      ====================================================== */}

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
          animation:
            eventsSlideLeft
            0.45s
            cubic-bezier(0.22, 1, 0.36, 1)
            both;
        }

        .animate-events-slide-right {
          animation:
            eventsSlideRight
            0.45s
            cubic-bezier(0.22, 1, 0.36, 1)
            both;
        }

        .event-detail-panel {
          animation:
            eventDetailEnter
            0.45s
            cubic-bezier(0.22, 1, 0.36, 1)
            both;
        }

      `}</style>

    </main>
  );
}