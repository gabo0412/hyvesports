export type EventStatus = "UPCOMING" | "COMPLETED";

export type EventItem = {
  id: number;
  title: string;
  year: string;
  status: EventStatus;

  /**
   * Used for the countdown.
   *
   * Example:
   * 2026-10-25T00:00:00+08:00
   */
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

  raceDetails?: {
    distance: string;
    fee: string;
    description: string;
    inclusions: string;
  }[];
};

/**
 * =========================================================
 * HYVESPORTS EVENTS
 * =========================================================
 *
 * SINGLE SOURCE OF TRUTH
 *
 * Both:
 *
 *   HOME PAGE
 *   EVENTS PAGE
 *
 * use this same event list.
 *
 * =========================================================
 */

export const events: EventItem[] = [
  /* =======================================================
     UPCOMING EVENTS
  ======================================================= */

  {
    id: 10,
    title: "ICA LEGACY RUN 2026",
    year: "2026",
    status: "UPCOMING",

    targetDate: "2026-10-11T00:00:00+08:00",

    month: "OCT",
    day: "11",

    location: "TBC",
    distance: "5K · 3K · 1K · 500M",
    category: "RUNNING",

    description:
      "The Legacy Runs Again! Lace up and be part of a meaningful celebration as ICA marks its 90th year with a fun-filled morning of running, movement, wellness, and family fun.",

    image: "/images/ICA1.png",

    gallery: [
      "/images/ICA1.png",
    ],

    registerUrl:
      "https://raceonic.com/events/ica-legacy-run-2026/register",

    extraTitle: "REGISTRATION",

    extraText:
      "Registration is open from August 11 to October 11, 2026. All race categories are priced at ₱950.",

    highlights: [
      "October 11, 2026",
      "ICA 90th Year Celebration",
      "5K — ₱950",
      "3K — ₱950",
      "1K — ₱950",
      "500M — ₱950",
      "Registration: Aug 11 – Oct 11",
      "Running · Movement · Wellness · Family Fun",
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

    image: "/images/yakult-1.png",

    gallery: [
      "/images/yakult-1.png",
    ],

    registerUrl:
      "https://registration.yakult10miler.com/events",

    websiteUrl:
      "https://yakult10miler.com/",

    extraTitle:
      "THE 34TH YAKULT 10-MILER",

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

    extraTitle:
      "FROM ZERO TO HERO",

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
    id: 12,
    title: "SHARE THE ALAGA RUN YEAR 2",
    year: "2027",
    status: "UPCOMING",

    targetDate: "2027-02-20T00:00:00+08:00",

    month: "FEB",
    day: "20",

    location: "SM MOA COMPLEX, PASAY CITY",
    distance: "21K · 10K · 5K · 1KM",
    category: "RUNNING",

    description:
      "Share The Alaga Run returns for Year 2! Get ready for another exciting running experience at the SM MOA Complex in Pasay City, with race categories for every kind of runner.",

    image: "/images/Watsons2.jpg",

    gallery: [
      "/images/Watsons2.jpg",
      "/images/SizeWatsons.jpg",
      "/images/Watsons1k.jpg",
      "/images/Watsons3k.jpg",
      "/images/Watsons5k.jpg",
      "/images/Watsons10k.jpg",
      "/images/Watsons21k.jpg",
     
    ],

    raceDetails: [
      {
        distance: "21K",
        fee: "₱2,500",
        description: "Competitive runners",
        inclusions:
          "Event Shirt, Race Bib, Drawstring Bag, 21K Finisher's Medal, 21K Finisher's Shirt",
      },
      {
        distance: "10K",
        fee: "₱1,800",
        description: "Largest participation",
        inclusions:
          "Event Shirt, Race Bib, Drawstring Bag, Finisher's Medal",
      },
      {
        distance: "5K",
        fee: "₱1,500",
        description: "Popular mid-distance",
        inclusions:
          "Event Shirt, Race Bib, Drawstring Bag, Finisher's Medal",
      },
      {
        distance: "1KM",
        fee: "₱1,000",
        description: "Entry-level distance, family friendly",
        inclusions:
          "Event Shirt, Race Bib, Drawstring Bag, Finisher's Medal",
      },
    ],
  },

  {
    id: 11,
    title: "TRIFACTOR ASIA SERIES - PHILIPPINES 2027",
    year: "2027",
    status: "UPCOMING",

    targetDate: "2027-03-07T00:00:00+08:00",

    month: "MAR",
    day: "07",

    location: "TBC",
    distance: "SWIM · BIKE · RUN",
    category: "MULTISPORT",

    description:
      "The TriFactor Philippines is a premier endurance event that brings together athletes from across the region to compete in a multi-discipline race combining swimming, cycling, and running.",

    image: "/images/Tri1.png",

    gallery: [
      "/images/Tri1.png",
    ],

    registerUrl:
      "https://registration.hyvesport.com/register/trifactor-asia-series-philippines-2027",

    extraTitle:
      "TRIFACTOR PHILIPPINES 2027",

    extraText:
      "A multi-discipline endurance experience combining swimming, cycling, and running, bringing athletes from across the region together.",

    highlights: [
      "March 7, 2027",
      "TriFactor Asia Series",
      "Swimming",
      "Cycling",
      "Running",
      "Multi-Discipline Endurance Race",
      "Athletes from Across the Region",
    ],
  },
];

/**
 * =========================================================
 * UPCOMING EVENTS
 * =========================================================
 *
 * This is what the HOME PAGE should use.
 *
 * An event must:
 *
 * 1. Have status UPCOMING
 * 2. Have a targetDate that has not passed
 *
 * =========================================================
 */

export const upcomingEvents = events
  .filter((event) => {
    if (event.status !== "UPCOMING") {
      return false;
    }

    if (!event.targetDate) {
      return true;
    }

    return new Date(event.targetDate).getTime() > Date.now();
  })
  .sort((a, b) => {
    if (!a.targetDate && !b.targetDate) {
      return 0;
    }

    if (!a.targetDate) {
      return 1;
    }

    if (!b.targetDate) {
      return -1;
    }

    return (
      new Date(a.targetDate).getTime() -
      new Date(b.targetDate).getTime()
    );
  });