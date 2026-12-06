"use client";

/**
 * HeroAboutStage — scroll-linked transition from Hero to About. On desktop-sized viewports
 * both sit in one sticky stage: scrolling dissolves the hero (scale/blur/fade) and brings
 * the About content in, instead of scrolling the page content upward. On small viewports
 * it falls back to a plain stacked layout. Owns anchors #hero, #about and #stack (used by
 * SectionDots and the navbar). Used by app/page.tsx.
 */
import { useRef, useState, useSyncExternalStore } from "react";
import { StageProgressContext } from "./StageItem";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/** true: About items play in automatically (staggered) once the stage flips; false: scroll-linked. */
const AUTO_REVEAL = true;
const QUERY = "(min-width: 768px) and (min-height: 520px)";

function subscribe(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export default function HeroAboutStage({
  hero,
  about,
  stack,
}: {
  hero: React.ReactNode;
  about: React.ReactNode;
  stack: React.ReactNode;
}) {
  const reduced = useReducedMotionSafe();
  const wide = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  const stage = wide && !reduced;

  const outer = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({
    target: outer,
    offset: ["start start", "end end"],
  });

  // Hero dissolves (0 ? 0.3)
  const heroOpacity = useTransform(p, [0, 0.275], [1, 0]);
  const heroScale = useTransform(p, [0, 0.3], [1, 0.94]);
  const heroY = useTransform(p, [0, 0.3], [0, -48]);
  const heroFilter = useTransform(p, [0, 0.3], ["blur(0px)", "blur(10px)"]);

  // About fades in (0.15 ? 0.225), dissolves out (0.55 ? 0.8)
  const aboutOpacity = useTransform(p, [0.15, 0.225, 0.55, 0.8], [0, 1, 1, 0]);
  const aboutScale = useTransform(p, [0.55, 0.8], [1, 0.94]);
  const aboutY = useTransform(p, [0.55, 0.8], [0, -48]);
  const aboutFilter = useTransform(p, [0.55, 0.8], ["blur(0px)", "blur(10px)"]);

  // Stack fades in (0.65 ? 0.75)
  const stackOpacity = useTransform(p, [0.65, 0.75], [0, 1]);

  const [aboutActive, setAboutActive] = useState(false);
  const [stackActive, setStackActive] = useState(false);
  useMotionValueEvent(p, "change", (v) => {
    setAboutActive(v > 0.225 && v < 0.6);
    setStackActive(v > 0.72);
  });

  if (!stage) {
    return (
      <StageProgressContext.Provider value={null}>
      <div ref={outer} id="hero" className="scroll-mt-16">
        {hero}
        <section
          id="about"
          className="snap-section overflow-x-clip border-t border-line bg-surface/50 py-16 md:py-24"
        >
          {about}
        </section>
        <section
          id="stack"
          className="snap-section relative overflow-hidden border-t border-line py-16 md:py-24"
        >
          {stack}
        </section>
      </div>
      </StageProgressContext.Provider>
    );
  }

  return (
    <StageProgressContext.Provider
      value={{ progress: p, aboutActive, stackActive, auto: AUTO_REVEAL }}
    >
      <div ref={outer} id="hero" className="relative h-[300svh]">
        {/* anchors one and two viewports below the stage top */}
        <div
          id="about"
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-[100svh] h-px w-px scroll-mt-16"
        />
        <div
          id="stack"
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-[200svh] h-px w-px scroll-mt-16"
        />
        <div className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden bg-canvas">
          <motion.div
            className="absolute inset-0"
            style={{
              opacity: heroOpacity,
              scale: heroScale,
              y: heroY,
              filter: heroFilter,
              pointerEvents: aboutActive || stackActive ? "none" : "auto",
            }}
          >
            {hero}
          </motion.div>
          <motion.div
            className="absolute inset-0 flex items-center"
            style={{
              opacity: aboutOpacity,
              scale: aboutScale,
              y: aboutY,
              filter: aboutFilter,
              pointerEvents: aboutActive ? "auto" : "none",
            }}
          >
            {about}
          </motion.div>
          <motion.div
            className="absolute inset-0 flex items-center"
            style={{
              opacity: stackOpacity,
              pointerEvents: stackActive ? "auto" : "none",
            }}
          >
            {stack}
          </motion.div>
        </div>
      </div>
    </StageProgressContext.Provider>
  );
}