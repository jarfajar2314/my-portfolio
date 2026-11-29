"use client";

/**
 * CustomCursor — ring + dot that follow the pointer inside the hero (Motion springs).
 * The native cursor stays visible. Fine pointers only; hidden under reduced motion.
 */
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor({ hostRef }: { hostRef: React.RefObject<HTMLElement | null> }) {
  const [enabled, setEnabled] = useState(false);
  const [inside, setInside] = useState(false);
  const [grow, setGrow] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 220, damping: 22, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 220, damping: 22, mass: 0.5 });

  useEffect(() => {
    const ok =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const host = hostRef.current;
    if (!ok || !host) return;
    setEnabled(true);

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setInside(true);
      setGrow(!!(e.target as Element | null)?.closest?.("a,button"));
    };
    const leave = () => setInside(false);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [hostRef, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ x: rx, y: ry }}
        animate={{ opacity: inside ? 1 : 0, scale: grow ? 1.9 : 1 }}
        transition={{ duration: 0.2 }}
        className="pointer-events-none fixed left-0 top-0 z-50 -ml-4 -mt-4 h-8 w-8 rounded-full border border-accent"
      />
      <motion.div
        aria-hidden="true"
        style={{ x, y }}
        animate={{ opacity: inside ? 1 : 0 }}
        className="pointer-events-none fixed left-0 top-0 z-50 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-accent"
      />
    </>
  );
}
