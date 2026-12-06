"use client";

/**
 * HeroShell — full-screen hero container: field canvas, legibility veil, custom cursor.
 * Children (server-rendered copy) sit above. Used by app/page.tsx.
 */
import { useRef } from "react";
import FieldCanvas from "./FieldCanvas";
import CustomCursor from "./CustomCursor";

export default function HeroShell({ children, id }: { children: React.ReactNode; id?: string }) {
  const ref = useRef<HTMLElement>(null);

  return (
    <section
      id={id}
      ref={ref}
      className="relative snap-start scroll-mt-16 flex min-h-[calc(100svh-4rem)] items-center overflow-hidden"
    >
      <FieldCanvas />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_20%_50%,var(--bg)_30%,transparent_100%)]"
      />
      <CustomCursor hostRef={ref} />
      <div className="relative mx-auto w-full max-w-5xl px-5 pt-8 pb-12 sm:py-16 md:px-8 md:py-20">{children}</div>
    </section>
  );
}
