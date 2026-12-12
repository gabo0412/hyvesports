"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ScrollEffects({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const targets = root.querySelectorAll<HTMLElement>("[data-scroll-reveal]");
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          window.requestAnimationFrame(() => {
            entry.target.classList.add("scroll-reveal-visible");
          });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    targets.forEach((target) => {
      const delay = Number(target.dataset.scrollRevealDelay ?? 0);
      target.style.setProperty("--scroll-reveal-delay", `${delay}ms`);
      target.classList.add("scroll-reveal");
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}

