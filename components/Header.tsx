"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/partner-with-us" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black">
      <div className="mx-auto flex h-[60px] max-w-[1180px] items-center px-6">

        {/* LOGO */}
        <Link
          href="/"
          aria-label="HyveSports Home"
          className="flex shrink-0 items-center"
        >
          <img
            src="/images/hyvesports-logo.png"
            alt="HyveSports"
            className="h-[34px] w-auto object-contain"
          />
        </Link>

        {/* DESKTOP NAV */}
        <nav className="ml-auto flex h-full items-center">

          {navigation.map((item, index) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <div
                key={item.href}
                className="flex h-full items-center"
              >
                <Link
                  href={item.href}
                  className={`flex h-full items-center px-5 text-[11px] font-black uppercase tracking-[0.02em] transition-colors ${
                    isActive
                      ? "text-[#FFD400]"
                      : "text-white hover:text-[#FFD400]"
                  }`}
                >
                  {item.label}
                </Link>

                {index < navigation.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="h-5 w-px bg-white/35"
                  />
                )}
              </div>
            );
          })}

        </nav>

        {/* SEARCH */}
        <div className="ml-6">
          <div className="relative flex h-[28px] w-[175px] items-center rounded-full border border-white/75">

            <input
              type="text"
              aria-label="Search"
              className="h-full w-full bg-transparent px-4 pr-9 text-[10px] text-white outline-none"
            />

            <svg
              className="absolute right-3 h-[15px] w-[15px] text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>

          </div>
        </div>

        {/* HAMBURGER */}
        <button
          type="button"
          aria-label="Open navigation menu"
          className="ml-5 flex h-9 w-9 items-center justify-center"
        >
          <span className="flex flex-col gap-[5px]">
            <span className="h-[2px] w-[22px] bg-white" />
            <span className="h-[2px] w-[22px] bg-white" />
            <span className="h-[2px] w-[22px] bg-white" />
          </span>
        </button>

      </div>
    </header>
  );
}