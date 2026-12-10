
export type EventStatus = "UPCOMING" | "COMPLETED";

export type EventItem = {
  id: number;
  title: string;
  year: string;
  status: EventStatus;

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

  faqs?: { question: string; answer: string }[];

  raceDetails?: {
    distance: string;
    fee: string;
    description: string;
    inclusions: string;
  }[];
};

/* =========================================================
   HYVESPORTS EVENTS
   SINGLE SOURCE OF TRUTH
========================================================= */

export const events: EventItem[] = [
  {
    id: 10,
    title: "ICA LEGACY RUN 2026",
    year: "2026",
    status: "COMPLETED",
    targetDate: "2026-10-11T00:00:00+08:00",
    month: "OCT",
    day: "11",
    location: "TBC",
    distance: "5K · 3K · 1K · 500M",
    category: "RUNNING",
    description:
      "The Legacy Runs Again! Lace up and be part of a meaningful celebration as ICA marks its 90th year with a fun-filled morning of running, movement, wellness, and family fun.",
    image: "/images/events/ICA1.png",
    gallery: ["/images/events/ICA1.png"],
    registerUrl:
      "https://raceonic.com/events/ica-legacy-run-2026/register",
    extraTitle: "REGISTRATION",
    extraText:
      "Registration was open from August 11 to October 11, 2026.",
    highlights: [
      "October 11, 2026",
      "ICA 90th Year Celebration",
      "5K",
      "3K",
      "1K",
      "500M",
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
    image: "/images/events/yakult-1.png",
    gallery: ["/images/events/yakult-1.png"],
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
  targetDate: "2026-12-13T00:00:00+08:00",
  month: "DEC",
  day: "13",
  location: "SM MOA COMPLEX, PASAY CITY",
  distance: "5K · 10K · 21K",
  category: "RUNNING",
  description:
    "Following the successful expansion of the Garmin Run Series into a global stage, the event makes its highly anticipated return to the Philippines in 2026 as part of the Garmin Run Marathon Series. Rescheduled to December 13, 2026.",
  image: "/images/events/garmin-1.jpg",
  gallery: [
    "/images/events/garmin-1.jpg",
    "/images/events/garmin-2.png",
    "/images/events/garmin-3.png",
    "/images/events/garmin-4.png",
  ],
  registerUrl:
    "https://registration.hyvesport.com/register/2026-garmin-run-marathon-series-philippines",
  extraTitle: "FROM ZERO TO HERO",
  extraText:
    "The Garmin Run Marathon Series Philippines is more than a race; it is a celebration of personal progress, global connection, and the relentless drive to push limits.",
  highlights: [
    "December 13, 2026 — Rescheduled Date",
    "SM MOA Complex, Pasay City",
    "5K",
    "10K",
    "21K",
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
    image: "/images/events/Watsons22.jpg",
    gallery: [
      "/images/events/Watsons2.jpg",
      "/images/events/SizeWatsons.jpg",
      "/images/events/Watsons1k.jpg",
      "/images/events/Watsons3k.jpg",
      "/images/events/Watsons5k.jpg",
      "/images/events/Watsons10k.jpg",
      "/images/events/Watsons21k.jpg",
    ],
    registerUrl:
      "https://registration.hyvesport.com/register/watsons-x-unilab-share-the-alaga-run-year-2",
    extraTitle: "HOW TO GET YOUR RACE KIT",
    extraText:
      "Be a Watsons Club member and make a qualifying purchase of participating Unilab products through Click & Collect on the Watsons App or website. Enter the applicable promo code before checkout. After successful pickup and validation, your Unique Redemption Code (URC) will be sent to your registered email within approximately 3–5 business days. Use your URC to register through HyveSports.",
    highlights: [
      "February 20, 2027",
      "SM MOA Complex, Pasay City",
      "21K",
      "10K",
      "5K",
      "1KM",
      "Watsons Club Membership Required",
      "Qualifying Unilab Purchase Required",
      "Unique Redemption Code Required",
    ],
    faqs: [
      { question: "How can I get a FREE Alaga Run Race Kit?", answer: "Be a Watsons Club member, purchase participating Unilab products through Click & Collect on the Watsons App or website, meet the minimum spend for your chosen race category, and enter its promo code before checkout." },
      { question: "What is the minimum purchase required for each race kit?", answer: "1KM: ₱1,000; 5KM: ₱1,500; 10KM: ₱1,800; 21KM: ₱2,500 in participating Unilab products." },
      { question: "Can I combine purchases to meet the minimum spend?", answer: "No. The required minimum spend must be met in one qualified transaction." },
      { question: "Can I purchase participating products that are on sale?", answer: "Yes. Discounted products qualify if the total for participating products meets the minimum spend." },
      { question: "What promo code should I use?", answer: "1KM: ALAGA1KM; 5KM: ALAGA5KM; 10KM: ALAGA10KM; 21KM: ALAGA21KM." },
      { question: "What happens if I forget to enter the promo code?", answer: "The transaction will not qualify for a free race kit." },
      { question: "When will I receive my URC?", answer: "Your Unique Redemption Code (URC) will be sent to your registered email approximately 3–5 business days after successful pickup and validation." },
      { question: "How do I use my URC?", answer: "Use your URC to register through the HyveSports registration page." },
      { question: "Where and when can I claim my race kit?", answer: "Race kits may be claimed at designated Watsons stores during the official claiming schedule. The store list will be announced." },
      { question: "Can I make multiple qualified purchases?", answer: "Yes. There is no limit, but each transaction must independently meet the requirements and earns one URC." },
      { question: "Can I transfer or exchange my URC or race kit?", answer: "No. URCs are non-transferable and valid for one-time use. Race kits cannot be exchanged or converted to cash." },
      { question: "Until when does the promotion run?", answer: "The promotion runs from October 10, 2026 through February 9, 2027, or until race kits are exhausted." },
      { question: "What if my order is incomplete or unsuccessful?", answer: "URCs are issued only for completed and validated orders. Incomplete, cancelled, or unsuccessful orders do not qualify." },
      { question: "Who can I contact for help?", answer: "For Watsons concerns, call 7-919-9999, email Watsons.customercare@watsons.com.ph, or message Watsons on Facebook. For registration or URC issues, email info@hyvesport.com." },
    ],
    raceDetails: [
      {
        distance: "21K",
        fee: "",
        description: "Access code required",
        inclusions:
          "Complete a qualifying purchase of participating Unilab products to receive your Unique Redemption Code (URC).",
      },
      {
        distance: "10K",
        fee: "",
        description: "Access code required",
        inclusions:
          "Complete a qualifying purchase of participating Unilab products to receive your Unique Redemption Code (URC).",
      },
      {
        distance: "5K",
        fee: "",
        description: "Access code required",
        inclusions:
          "Complete a qualifying purchase of participating Unilab products to receive your Unique Redemption Code (URC).",
      },
      {
        distance: "1KM",
        fee: "",
        description: "Access code required",
        inclusions:
          "Complete a qualifying purchase of participating Unilab products to receive your Unique Redemption Code (URC).",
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
    location:
      "NEW CLARK CITY SPORTS HUB · CLARK PARADE GROUNDS",
    distance: "SWIM · BIKE · RUN",
    category: "MULTISPORT",
    description:
      "The TriFactor Philippines is a premier endurance event that brings together athletes from across the region to compete in a multi-discipline race combining swimming, cycling, and running.",
    image: "/images/events/Tri1.png",
    gallery: ["/images/events/Tri1.png"],
    registerUrl:
      "https://registration.hyvesport.com/register/trifactor-asia-series-philippines-2027",
    extraTitle: "TRIFACTOR PHILIPPINES 2027",
    extraText:
      "A multi-discipline endurance experience combining swimming, cycling, and running, bringing athletes from across the region together.",
    highlights: [
      "March 7, 2027",
      "New Clark City Sports Hub",
      "Clark Parade Grounds",
      "TriFactor Asia Series",
      "Swimming",
      "Cycling",
      "Running",
      "Multi-Discipline Endurance Race",
      "Athletes from Across the Region",
    ],
  },
];

/* =========================================================
   DATE HELPERS
========================================================= */

function getValidEventTime(
  event: EventItem
): number | null {
  if (!event.targetDate) {
    return null;
  }

  const time = new Date(event.targetDate).getTime();

  return Number.isFinite(time)
    ? time
    : null;
}

/* =========================================================
   UPCOMING FILTER
========================================================= */

export function isEventUpcoming(
  event: EventItem,
  now: number = Date.now()
): boolean {
  if (event.status !== "UPCOMING") {
    return false;
  }

  const time = getValidEventTime(event);

  return time !== null && time > now;
}

export function getUpcomingEvents(
  now: number = Date.now()
): EventItem[] {
  return events
    .filter((event) =>
      isEventUpcoming(event, now)
    )
    .sort(
      (a, b) =>
        (getValidEventTime(a) ?? Infinity) -
        (getValidEventTime(b) ?? Infinity)
    );
}

/* =========================================================
   COMPLETED FILTER
========================================================= */

export function getCompletedEvents(
  now: number = Date.now()
): EventItem[] {
  return events
    .filter((event) => {
      if (event.status === "COMPLETED") {
        return true;
      }

      const time = getValidEventTime(event);

      return time !== null && time <= now;
    })
    .sort(
      (a, b) =>
        (getValidEventTime(b) ?? 0) -
        (getValidEventTime(a) ?? 0)
    );
}

/* =========================================================
   HOMEPAGE BACKWARD COMPATIBILITY
========================================================= */

// Existing Homepage imports continue to work.
// For live filtering, use getUpcomingEvents(now).

export const upcomingEvents =
  getUpcomingEvents();
