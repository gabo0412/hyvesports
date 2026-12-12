"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Events", href: "/events" },
  { label: "Sports Academy", href: "/sports-academy" },
  { label: "Partner With Us", href: "/partner-with-us" },
  { label: "Press", href: "/press" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-[100] border-b border-white/10 bg-black">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center px-5 sm:px-8 lg:px-10">

        {/* =====================================================
            LOGO
        ===================================================== */}
        <Link
          href="/"
          aria-label="HyveSports Home"
          onClick={closeMenu}
          className="flex shrink-0 items-center"
        >
          <img
            src="/images/brand/hyvesports-logo.png"
            alt="HyveSports"
            className="h-[32px] w-auto object-contain"
          />
        </Link>

        {/* =====================================================
            DESKTOP NAVIGATION
        ===================================================== */}
        <nav className="ml-auto hidden h-full items-center lg:flex">
          {navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative flex h-full items-center px-4 text-[9px] font-black uppercase tracking-[0.04em] transition-colors duration-200 ${
                  isActive
                    ? "text-[#FFD400]"
                    : "text-white hover:text-[#FFD400]"
                }`}
              >
                {item.label}

                {/* YELLOW ACTIVE / HOVER LINE */}
                <span
                  className={`absolute bottom-[8px] left-1/2 h-[3px] -translate-x-1/2 bg-[#FFD400] transition-all duration-200 ${
                    isActive ? "w-[18px]" : "w-0 group-hover:w-[18px]"
                  }`}
                />
              </Link>
            );
          })}

          <details className="group relative h-full">
            <summary
              className={`relative flex h-full cursor-pointer list-none items-center gap-2 px-4 text-[9px] font-black uppercase tracking-[0.04em] transition-colors duration-200 marker:hidden [&::-webkit-details-marker]:hidden ${
                pathname.startsWith("/garmin2026-")
                  ? "text-[#FFD400]"
                  : "text-white hover:text-[#FFD400]"
              }`}
            >
              Garmin Run 2026
              <span aria-hidden="true" className="text-[10px]">⌄</span>
              <span
                className={`absolute bottom-[8px] left-1/2 h-[3px] -translate-x-1/2 bg-[#FFD400] transition-all duration-200 ${
                  pathname.startsWith("/garmin2026-")
                    ? "w-[18px]"
                    : "w-0 group-hover:w-[18px]"
                }`}
              />
            </summary>
            <div className="absolute right-0 top-full z-[110] min-w-48 border border-white/15 bg-black py-2 shadow-xl">
              <Link
                href="/garmin2026-raceresult"
                className={`block px-5 py-3 text-[10px] font-black uppercase tracking-[0.06em] transition-colors hover:bg-white/5 hover:text-[#FFD400] ${
                  pathname === "/garmin2026-raceresult"
                    ? "text-[#FFD400]"
                    : "text-white"
                }`}
              >
                Race Results
              </Link>
              <Link
                href="/garmin2026-racephotos"
                className={`block px-5 py-3 text-[10px] font-black uppercase tracking-[0.06em] transition-colors hover:bg-white/5 hover:text-[#FFD400] ${
                  pathname === "/garmin2026-racephotos"
                    ? "text-[#FFD400]"
                    : "text-white"
                }`}
              >
                Race Photos
              </Link>
            </div>
          </details>
        </nav>

        {/* =====================================================
            DESKTOP RIGHT SIDE
        ===================================================== */}
        <div className="ml-4 hidden h-full items-center lg:flex">

          {/* LET'S CONNECT */}
          <Link
            href="/contact"
            className="group relative flex h-[68px] min-w-[158px] items-center justify-center overflow-hidden bg-[#FFD400] px-7 text-[9px] font-black uppercase tracking-[0.04em] text-black transition-colors duration-300 hover:bg-white"
            style={{
              clipPath:
                "polygon(15% 0, 100% 0, 85% 100%, 0 100%)",
            }}
          >
            <span className="flex items-center gap-3">
              Let&apos;s Connect

              <span className="text-[15px] leading-none transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>

          {/* PROFILE ICON */}
          <Link
            href="/contact"
            aria-label="Contact"
            className="ml-4 flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white text-white transition-colors duration-200 hover:border-[#FFD400] hover:text-[#FFD400]"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="8"
                r="3.5"
                stroke="currentColor"
                strokeWidth="1.4"
              />

              <path
                d="M5.5 20C6.4 16.7 8.6 15 12 15C15.4 15 17.6 16.7 18.5 20"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </Link>
        </div>

        {/* =====================================================
            MOBILE MENU BUTTON
        ===================================================== */}
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((current) => !current)}
          className="ml-auto flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[4px] border border-white/20 transition-colors duration-200 hover:border-[#FFD400] lg:hidden"
        >
          {/* TOP LINE */}
          <span
            className={`h-[1.5px] w-4 bg-white transition-all duration-200 ${
              menuOpen ? "translate-y-[5.5px] rotate-45" : ""
            }`}
          />

          {/* MIDDLE LINE */}
          <span
            className={`h-[1.5px] w-4 bg-white transition-all duration-200 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />

          {/* BOTTOM LINE */}
          <span
            className={`h-[1.5px] w-4 bg-white transition-all duration-200 ${
              menuOpen ? "-translate-y-[5.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* =====================================================
          MOBILE NAVIGATION
      ===================================================== */}
      <div
        id="mobile-navigation"
        className={`absolute left-0 right-0 top-[68px] border-b border-white/10 bg-black lg:hidden ${
          menuOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        } transition-all duration-200`}
      >
        <nav className="mx-auto max-w-[1440px] px-5 pb-5 pt-3 sm:px-8">

          {navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`flex min-h-[52px] items-center border-b border-white/10 text-[12px] font-black uppercase tracking-[0.04em] transition-colors duration-200 ${
                  isActive
                    ? "text-[#FFD400]"
                    : "text-white hover:text-[#FFD400]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="border-b border-white/10 py-3">
            <p
              className={`px-1 text-[10px] font-black uppercase tracking-[0.12em] ${
                pathname.startsWith("/garmin2026-")
                  ? "text-[#FFD400]"
                  : "text-white/45"
              }`}
            >
              Garmin Run 2026
            </p>
            <div className="mt-1 grid grid-cols-2 gap-2">
              <Link
                href="/garmin2026-raceresult"
                onClick={closeMenu}
                className={`flex min-h-11 items-center px-1 text-[11px] font-black uppercase tracking-[0.04em] transition-colors hover:text-[#FFD400] ${
                  pathname === "/garmin2026-raceresult"
                    ? "text-[#FFD400]"
                    : "text-white"
                }`}
              >
                Race Results
              </Link>
              <Link
                href="/garmin2026-racephotos"
                onClick={closeMenu}
                className={`flex min-h-11 items-center px-1 text-[11px] font-black uppercase tracking-[0.04em] transition-colors hover:text-[#FFD400] ${
                  pathname === "/garmin2026-racephotos"
                    ? "text-[#FFD400]"
                    : "text-white"
                }`}
              >
                Race Photos
              </Link>
            </div>
          </div>

          {/* MOBILE LET'S CONNECT */}
          <Link
            href="/contact"
            onClick={closeMenu}
            className="mt-5 flex h-[48px] w-full items-center justify-center bg-[#FFD400] text-[11px] font-black uppercase tracking-[0.04em] text-black transition-colors duration-200 hover:bg-white"
          >
            <span className="flex items-center gap-3">
              Let&apos;s Connect

              <span className="text-[16px] leading-none">
                →
              </span>
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

