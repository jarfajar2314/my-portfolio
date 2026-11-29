"use client";

/**
 * HeroTitle — h1 whose words rise out of a mask once on load (GSAP SplitText).
 * Reduced motion: text stays as rendered. Used by app/page.tsx hero.
 */
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

export default function HeroTitle({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const split = SplitText.create(el, {
        type: "words",
        mask: "words",
        maskClass: "hero-mask",
      });
      gsap.from(split.words, {
        yPercent: 115,
        duration: 1,
        ease: "expo.out",
        stagger: 0.07,
        delay: 0.15,
        onComplete: () => split.revert(),
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <h1 ref={ref} className={className}>
      {children}
    </h1>
  );
}
