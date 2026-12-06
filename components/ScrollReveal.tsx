"use client";

/**
 * ScrollReveal — section transition: content rises, sharpens and fades in once
 * when it enters the viewport (Motion whileInView). No effect under reduced motion.
 * Used to wrap the content of every section on /, /work and /work/[slug].
 */
import React from "react";
import { motion } from "motion/react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Replay the animation every time the section re-enters view (homepage slides). */
  repeat?: boolean;
}

export default function ScrollReveal({
  children,
  className = "",
  repeat = false,
}: ScrollRevealProps) {
  const reduced = useReducedMotionSafe();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: !repeat, amount: "some", margin: "0px 0px -48px 0px" }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
