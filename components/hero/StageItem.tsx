"use client";

/**
 * StageItem — reveal for one element inside the Hero→About stage. Two modes, chosen by the
 * stage (AUTO_REVEAL in HeroAboutStage): time-based (plays in automatically with `delay`
 * once the stage flips to About, reverses when it flips back) or scroll-linked between
 * [start, end] (0–1). Outside the stage (small screens) it renders static content.
 * Used by app/page.tsx (About) with HeroAboutStage.
 */
import { createContext, useContext } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

interface StageCtx {
  progress: MotionValue<number>;
  aboutActive: boolean;
  stackActive: boolean;
  auto: boolean;
}

export const StageProgressContext = createContext<StageCtx | null>(null);

interface StageItemProps {
  children: React.ReactNode;
  start?: number;
  end?: number;
  delay?: number;
  /** which stage section flips this item on (auto mode) */
  section?: "about" | "stack";
  x?: number;
  y?: number;
  className?: string;
}

export default function StageItem({
  children,
  start = 0.3,
  end = 0.8,
  delay = 0,
  section = "about",
  x = 0,
  y = 32,
  className,
}: StageItemProps) {
  const ctx = useContext(StageProgressContext);
  const reduced = useReducedMotionSafe();
  const fallback = useMotionValue(1);
  const progress = ctx?.progress ?? fallback;

  const opacity = useTransform(progress, [start, end], [0, 1], { clamp: true });
  const tx = useTransform(progress, [start, end], [x, 0], { clamp: true });
  const ty = useTransform(progress, [start, end], [y, 0], { clamp: true });
  const blur = useTransform(progress, [start, end], [8, 0], { clamp: true });
  const filter = useTransform(blur, (v) => (v < 0.05 ? "none" : `blur(${v}px)`));

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  if (ctx?.auto) {
    return (
      <motion.div
        className={className}
        initial="out"
        animate={(section === "stack" ? ctx.stackActive : ctx.aboutActive) ? "in" : "out"}
        variants={{
          out: {
            opacity: 0,
            x,
            y,
            filter: "blur(8px)",
            transition: { duration: 0.3, ease: "easeIn" },
          },
          in: {
            opacity: 1,
            x: 0,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] },
          },
        }}
      >
        {children}
      </motion.div>
    );
  }

  if (!ctx) {
    const mobileX = Math.max(-24, Math.min(24, x));
    const mobileDelay = Math.min(delay, 0.12);
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, x: mobileX, y: Math.min(y, 24), filter: "blur(6px)" }}
        whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
        viewport={{ once: false, amount: "some", margin: "0px 0px -32px 0px" }}
        transition={{ duration: 0.65, delay: mobileDelay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div className={className} style={{ opacity, x: tx, y: ty, filter }}>
      {children}
    </motion.div>
  );
}
