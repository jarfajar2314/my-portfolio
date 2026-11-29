"use client";

/**
 * FloatingPortrait — profile cutout and the arch behind it drift together (Motion).
 * Static under reduced motion. Used in About on app/page.tsx.
 */
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

export default function FloatingPortrait({ alt }: { alt: string }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      animate={reduced ? undefined : { y: [0, -14, 0], rotate: [0, 0.6, 0] }}
      transition={{ duration: 7, ease: "easeInOut", repeat: Infinity }}
      className="relative"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-[8%] bottom-0 top-[22%] rounded-t-full border border-line bg-accent-soft"
      />
      <Image
        src="/images/profile.png"
        alt={alt}
        width={978}
        height={1305}
        sizes="(min-width: 768px) 400px, 384px"
        className="relative h-auto w-full grayscale"
      />
    </motion.div>
  );
}
