"use client";

/**
 * ExperienceStage — Work History as a horizontal, scroll-driven stage on both mobile and
 * desktop: vertical scroll pins the section and slides the track sideways one experience at
 * a time (dwell, then glide). The active slide builds in (stagger) beside its own looping
 * SVG animation. Reduced motion falls back to the plain vertical timeline.
 * Used by app/page.tsx (#experience). Input: data/experience.ts.
 */
import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { ArrowUpRight } from "lucide-react";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { experienceVisuals } from "@/components/ExperienceVisuals";
import ExperienceTimeline from "@/components/ExperienceTimeline";

const N = experience.length;
const HOLD = 0.55; // fraction of each slide's scroll span spent holding before the glide

// Step-like track position: hold on slide i, then glide to i+1.
const IN: number[] = [0];
const OUT: number[] = [0];
for (let i = 0; i < N - 1; i++) {
  IN.push((i + HOLD) / N, (i + 1) / N);
  OUT.push((-i * 100) / N, (-(i + 1) * 100) / N);
}
IN.push(1);
OUT.push((-(N - 1) * 100) / N);

const EASE = [0.16, 1, 0.3, 1] as const;
const slide: Variants = {
  out: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
  in: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const rise: Variants = {
  out: { opacity: 0, y: 28, filter: "blur(6px)", transition: { duration: 0.25 } },
  in: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.75, ease: EASE } },
};
const pop: Variants = {
  out: { opacity: 0, scale: 0.9, x: 40, transition: { duration: 0.25 } },
  in: { opacity: 1, scale: 1, x: 0, transition: { duration: 0.9, ease: EASE } },
};

function Header() {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-accent">Experience</p>
      <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl md:mt-2 md:text-3xl">
        Work History
      </h2>
    </div>
  );
}

function CvLink() {
  return (
    <a
      href={profile.resumeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors hover:text-accent"
    >
      Full CV (PDF)
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  );
}

export default function ExperienceStage() {
  const reduced = useReducedMotionSafe();
  const outer = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const xPct = useTransform(p, IN, OUT);
  const x = useTransform(xPct, (v) => `${v}%`);
  const rail = useTransform(p, [0, 1], [0, 1]);
  const [idx, setIdx] = useState(0);
  useMotionValueEvent(p, "change", (v) =>
    setIdx(Math.max(0, Math.min(N - 1, Math.floor(v * N + (1 - HOLD))))),
  );

  if (reduced) {
    return (
      <div ref={outer} className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <Header />
          <CvLink />
        </div>
        <ExperienceTimeline />
      </div>
    );
  }

  const jump = (i: number) => {
    const el = outer.current;
    if (!el) return;
    const range = Math.max(1, el.offsetHeight - window.innerHeight);
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (i / N + 0.001) * range, behavior: "smooth" });
  };

  return (
    <div ref={outer} className="relative" style={{ height: `${N * 100}svh` }}>
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col overflow-hidden bg-canvas">
        {/* Header + progress rail */}
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-end justify-between gap-x-8 gap-y-3 px-5 pt-4 md:flex-nowrap md:px-8 md:pt-8">
          <Header />
          <div className="order-3 w-full md:order-2 md:w-auto md:flex-1">
            <div className="relative mx-auto md:max-w-md">
              <div className="absolute left-0 right-0 top-[7px] h-px bg-line" />
              <motion.div
                className="absolute left-0 right-0 top-[7px] h-px origin-left bg-accent"
                style={{ scaleX: rail }}
              />
              <div className="relative flex justify-between">
                {experience.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jump(i)}
                    aria-label={`Go to ${item.role}`}
                    aria-current={idx === i ? "true" : undefined}
                    className="group flex flex-col items-center gap-1 md:gap-1.5"
                  >
                    <span
                      className={`block h-3.5 w-3.5 rounded-full border-2 transition-all duration-300 ${
                        idx >= i
                          ? "border-accent bg-accent"
                          : "border-line bg-canvas group-hover:border-ink-muted"
                      } ${idx === i ? "scale-125" : ""}`}
                    />
                    <span
                      className={`font-mono text-[10px] transition-colors md:text-[11px] ${
                        idx === i ? "text-ink" : "text-ink-subtle"
                      }`}
                    >
                      {item.period.match(/\d{4}/)?.[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="order-2 md:order-3">
            <CvLink />
          </div>
        </div>

        {/* Sliding track */}
        <div className="min-h-0 flex-1">
          <motion.div className="flex h-full" style={{ width: `${N * 100}%`, x }}>
            {experience.map((item, i) => (
              <motion.article
                key={item.id}
                variants={slide}
                initial="out"
                animate={idx === i ? "in" : "out"}
                className="relative flex h-full shrink-0 items-start md:items-center"
                style={{ width: `${100 / N}%` }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-2 select-none font-display text-6xl font-extrabold leading-none text-ink/[0.04] md:right-8 md:text-[9rem]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative mx-auto grid h-full w-full max-w-5xl grid-cols-1 content-start gap-4 overflow-y-auto px-5 pb-14 pt-3 md:h-auto md:grid-cols-12 md:content-center md:items-center md:gap-10 md:overflow-visible md:px-8 md:pb-0 md:pt-0">
                  <div className="order-last md:order-first md:col-span-7">
                    <motion.p
                      variants={rise}
                      className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle md:text-xs"
                    >
                      {item.period}
                    </motion.p>
                    <motion.h3
                      variants={rise}
                      className="mt-1 font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl md:mt-2 md:text-3xl lg:text-4xl"
                    >
                      {item.role}
                    </motion.h3>
                    <motion.p variants={rise} className="mt-1 text-xs font-medium text-accent md:text-sm">
                      {item.company}
                      <span className="font-normal text-ink-subtle"> · {item.location}</span>
                    </motion.p>
                    {item.previousRole && (
                      <motion.p variants={rise} className="mt-0.5 font-mono text-[11px] text-ink-subtle">
                        Previously: {item.previousRole}
                      </motion.p>
                    )}
                    <motion.p
                      variants={rise}
                      className="mt-2.5 text-xs leading-relaxed text-ink-muted sm:text-sm md:mt-4"
                    >
                      {item.summary}
                    </motion.p>
                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-ink-muted sm:text-[13px] md:mt-4 md:space-y-2">
                      {item.highlights.map((point) => (
                        <motion.li key={point} variants={rise} className="flex gap-2.5">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                  <div className="order-first md:order-last md:col-span-5">
                    <motion.div
                      variants={pop}
                      className="mx-auto h-28 w-full max-w-xs rounded-2xl border border-line bg-surface p-3 shadow-sm md:mx-0 md:aspect-[8/5] md:h-auto md:max-w-none md:p-4"
                    >
                      {experienceVisuals[item.id]}
                    </motion.div>
                    <motion.div variants={rise} className="mt-3 flex flex-wrap gap-1.5 md:mt-4">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-line bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </motion.div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
