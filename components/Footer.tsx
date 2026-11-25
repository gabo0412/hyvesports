import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white">
      <div className="h-px w-full bg-white/10" />

      <div
        className="
          mx-auto
          w-full
          max-w-[1440px]
          px-5
          py-6
          sm:px-10
          sm:py-7
          lg:px-12
          lg:py-0
        "
      >
        <div
          className="
            flex
            w-full
            flex-col
            items-center
            justify-center
            gap-6

            sm:gap-6

            lg:min-h-[84px]
            lg:flex-row
            lg:items-center
            lg:justify-between
            lg:gap-6
          "
        >
          {/* =====================================================
              COPYRIGHT
          ===================================================== */}
          <div
            className="
              shrink-0
              text-center

              lg:text-left
            "
          >
            <p
              className="
                whitespace-nowrap
                text-[8px]
                font-black
                uppercase
                tracking-[0.08em]
                text-white
              "
            >
              © 2026 HYVESPORTS. ALL RIGHTS RESERVED.
            </p>
          </div>

          {/* =====================================================
              SOCIAL MEDIA
          ===================================================== */}
          <div
            className="
              flex
              items-center
              justify-center
              gap-3
            "
          >
            <span
              className="
                mr-1
                text-[7px]
                font-black
                uppercase
                tracking-[0.15em]
                text-white/50
                sm:mr-2
              "
            >
              Follow Us
            </span>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/hyvesportsph"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="
                flex
                h-8
                w-8
                shrink-0
                items-center
                justify-center
                border
                border-white/20
                text-white
                transition-all
                duration-300
                hover:border-[#FFD400]
                hover:bg-[#FFD400]
                hover:text-black
              "
            >
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 fill-current"
              >
                <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v3H6v4h3v6h4v-6h3l1-4h-4V9c0-.6.4-1 1-1z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/hyvesportsph?gwpx=ZHh0emFhNnpkZGRh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="
                flex
                h-8
                w-8
                shrink-0
                items-center
                justify-center
                border
                border-white/20
                text-white
                transition-all
                duration-300
                hover:border-[#FFD400]
                hover:bg-[#FFD400]
                hover:text-black
              "
            >
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 fill-none stroke-current"
                strokeWidth="1.8"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  className="fill-current stroke-none"
                />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com/@HYVESportsPh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="
                flex
                h-8
                w-8
                shrink-0
                items-center
                justify-center
                border
                border-white/20
                text-white
                transition-all
                duration-300
                hover:border-[#FFD400]
                hover:bg-[#FFD400]
                hover:text-black
              "
            >
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 fill-current"
              >
                <path d="M21.6 7.2a2.9 2.9 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.9 2.9 0 0 0-2 2C2 9 2 12 2 12s0 3 .4 4.8a2.9 2.9 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.9 2.9 0 0 0 2-2C22 15 22 12 22 12s0-3-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" />
              </svg>
            </a>
          </div>

          {/* =====================================================
              RIGHT LINKS
          ===================================================== */}
          <div
            className="
              flex
              items-center
              justify-center
              gap-6
              sm:gap-8
            "
          >
            <Link
              href="/contact"
              className="
                whitespace-nowrap
                text-[8px]
                font-black
                uppercase
                text-white
                transition-colors
                duration-300
                hover:text-[#FFD400]
              "
            >
              Contact
            </Link>

            <Link
              href="/partner-with-us"
              className="
                whitespace-nowrap
                text-[8px]
                font-black
                uppercase
                text-white
                transition-colors
                duration-300
                hover:text-[#FFD400]
              "
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
