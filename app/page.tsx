import Header from "@/components/Header";
import Link from "next/link";

type EventItem = {
  id: number;
  title: string;
  date: string;
  location: string;
  category: string;
  image: string;
};

const events: EventItem[] = [
  {
    id: 1,
    title: "THE MUSIC RUN BY ACER | INTEL",
    date: "SEP 13, 2026",
    location: "SM MOA COMPLEX",
    category: "RUN • 5K • 10K • 5K PARTY PACE",
    image: "/images/tmr-p1.jpg",
  },
  {
    id: 2,
    title: "YAKULT 10-MILER",
    date: "OCT 18, 2026",
    location: "MANILA",
    category: "10-MILER",
    image: "/images/yakult-1.jpg",
  },
  {
    id: 3,
    title: "GARMIN RUN MARATHON SERIES - PHILIPPINES",
    date: "OCT 25, 2026",
    location: "SM MOA COMPLEX",
    category: "RUN • 5K • 10K • 21K",
    image: "/images/GarminB.png",
  },
  {
    id: 4,
    title: "WATSONS X UNILAB SHARE THE ALAGA RUN",
    date: "FEB 22, 2026",
    location: "SM MOA COMPLEX",
    category: "RUN • 1K • 3K • 5K • 10K",
    image: "/images/watsons-p1.jpg",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-black text-white">

      {/* =========================================================
          HEADER
      ========================================================= */}

      <Header />

      {/* =========================================================
          HERO
      ========================================================= */}

      <section className="relative min-h-[560px] overflow-hidden bg-black sm:min-h-[620px] lg:h-[720px] lg:min-h-0">

        {/* HERO IMAGE */}

        <img
          src="/images/Home1.png"
          alt="HyveSports event"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* DARK OVERLAYS */}

        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

        {/* HERO CONTENT */}

        <div className="relative z-10 mx-auto flex h-full max-w-[1600px] items-center px-6 pt-[72px] sm:px-10 lg:px-[7vw]">

          <div className="max-w-[720px]">

            {/* MAIN TITLE */}

            <h1 className="text-[82px] font-black uppercase leading-[0.8] tracking-[-0.06em] text-white sm:text-[105px] lg:text-[125px] xl:text-[145px]">
              LOREM
              <br />
              IPSUM
            </h1>

            {/* SUBTITLE */}

            <h2 className="mt-8 max-w-[650px] text-[16px] font-black leading-6 text-white sm:text-[19px] lg:text-[21px]">
              lorem ipsum dolor sit amet consectetur adipiscing
            </h2>

            {/* DESCRIPTION */}

            <p className="mt-7 max-w-[570px] text-[12px] font-medium leading-[1.55] text-white sm:text-[13px] lg:text-[14px]">
              lorem ipsum dolor sit amet consectetur adipiscing elit quo
              culpa officia id dolore ut dolor cum quibusdam proident sunt
              id pariatur corrupti imperdiet nostrud odio quo ex omnis culpa
              reprehenderit praesentium ipsum est
            </p>

          </div>
        </div>
      </section>

      {/* =========================================================
          UPCOMING EVENTS
      ========================================================= */}

      <section className="relative overflow-hidden bg-black px-3 pb-14 pt-10 sm:px-4 lg:px-[2vw]">

        {/* LEFT YELLOW DOT PATTERN */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-20px] left-[-20px] h-[170px] w-[220px] opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle, #FFD400 0 3px, transparent 3.5px)",
            backgroundSize: "15px 15px",
            maskImage:
              "linear-gradient(to top, black, transparent 90%)",
            WebkitMaskImage:
              "linear-gradient(to top, black, transparent 90%)",
          }}
        />

        {/* RIGHT YELLOW DOT PATTERN */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-20px] right-[-10px] h-[220px] w-[250px] opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(circle, #FFD400 0 3px, transparent 3.5px)",
            backgroundSize: "15px 15px",
            maskImage:
              "linear-gradient(to top left, black 15%, transparent 80%)",
            WebkitMaskImage:
              "linear-gradient(to top left, black 15%, transparent 80%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1800px]">

          {/* TITLE */}

          <div className="mb-6 flex items-center px-1">

            <span className="mr-2 h-[6px] w-[6px] bg-[#FFD400]" />

            <h2 className="text-[11px] font-black uppercase tracking-[0.03em] text-white sm:text-[12px]">
              UPCOMING EVENTS
            </h2>

          </div>

          {/* EVENT GRID */}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(300px,1fr))] lg:gap-4">

            {events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
              />
            ))}

          </div>
        </div>
      </section>

      {/* =========================================================
          FOOTER
      ========================================================= */}

      <footer className="border-t border-white/10 bg-black px-5 py-5 sm:px-7 lg:px-[4.5vw]">

        <div className="mx-auto flex max-w-[1600px] items-center justify-between">

          <p className="text-[7px] font-bold uppercase tracking-[0.08em] text-white/50">
            © 2026 HYVESPORTS. ALL RIGHTS RESERVED.
          </p>

          <div className="flex gap-4">

            <Link
              href="/contact"
              className="text-[7px] font-black uppercase text-white hover:text-[#FFD400]"
            >
              CONTACT
            </Link>

            <Link
              href="/partner-with-us"
              className="text-[7px] font-black uppercase text-white hover:text-[#FFD400]"
            >
              PARTNER WITH US
            </Link>

          </div>

        </div>
      </footer>

    </main>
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
      className="group block w-full overflow-hidden bg-white text-black shadow-[0_8px_25px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:-translate-y-1"
    >

      {/* EVENT IMAGE */}

      <div className="relative aspect-[3/4] w-full overflow-hidden bg-black">

        <img
          src={event.image}
          alt={event.title}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
        />

      </div>

      {/* EVENT INFORMATION */}

      <div className="bg-white">

        {/* DATE + LOCATION */}

        <div className="flex h-[40px] items-center border-b border-black/10 px-3.5">

          <div className="flex items-center gap-2">

            <CalendarSmallIcon />

            <span className="text-[8px] font-bold uppercase tracking-[0.02em] text-black">
              {event.date}
            </span>

          </div>

          <div className="ml-auto max-w-[55%]">

            <span className="block truncate text-right text-[8px] font-bold uppercase tracking-[0.02em] text-black">
              • {event.location}
            </span>

          </div>

        </div>

        {/* TITLE + ARROW */}

        <div className="flex min-h-[68px] items-center justify-between gap-3 border-b border-black/10 px-3.5 py-3">

          <div className="min-w-0">

            <h3 className="text-[11px] font-black uppercase leading-[1.15] tracking-[-0.01em] text-black">
              {event.title}
            </h3>

            <p className="mt-1.5 text-[7px] font-bold uppercase leading-[1.25] text-black/60">
              {event.category}
            </p>

          </div>

          <span className="shrink-0 text-[20px] font-black leading-none text-[#D4AF00] transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>

        </div>

        {/* VIEW EVENT */}

        <div className="flex h-[38px] items-center px-3.5">

          <span className="text-[8px] font-black uppercase tracking-[0.04em] text-black">
            VIEW EVENT
          </span>

        </div>

      </div>
    </Link>
  );
}

/* =========================================================
   CALENDAR ICON
========================================================= */

function CalendarSmallIcon() {
  return (
    <svg
      width="12"
      height="12"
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
    </svg>
  );
}