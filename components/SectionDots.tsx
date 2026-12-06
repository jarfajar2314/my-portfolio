"use client";

/**
 * SectionDots — homepage scrollspy: fixed dot rail that highlights the section in view
 * and jumps to a section on click. Also enables CSS scroll-snap (html.snap-home) while
 * mounted so other routes keep normal scrolling. Used by app/page.tsx.
 */
import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "open-source", label: "Open Source" },
  { id: "contact", label: "Contact" },
];

export default function SectionDots() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    document.documentElement.classList.add("snap-home");
    const update = () => {
      const mid = window.innerHeight * 0.5;
      let cur = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= mid) cur = s.id;
      }
      setActive(cur);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.documentElement.classList.remove("snap-home");
    };
  }, []);

  return (
    <nav
      aria-label="Page sections"
      className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 flex-row items-center gap-0.5 rounded-full border border-line bg-surface/85 px-2.5 py-1.5 shadow-sm backdrop-blur-md md:bottom-auto md:left-auto md:right-4 md:top-1/2 md:translate-x-0 md:-translate-y-1/2 md:flex-col md:gap-1 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none"
    >
      {SECTIONS.map((s) => {
        const on = active === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-label={s.label}
            aria-current={on ? "true" : undefined}
            className="group relative flex h-7 w-7 items-center justify-center md:h-6 md:w-6"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                on
                  ? "h-1.5 w-4 bg-accent md:h-3 md:w-1.5"
                  : "h-1.5 w-1.5 bg-ink-subtle/50 group-hover:bg-ink-muted"
              }`}
            />
            <span className="pointer-events-none absolute right-7 hidden whitespace-nowrap rounded-md border border-line bg-surface px-2 py-1 font-mono text-[11px] text-ink opacity-0 transition-opacity group-hover:opacity-100 md:block">
              {s.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
