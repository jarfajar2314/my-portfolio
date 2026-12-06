"use client";

/**
 * StackShowcase — Core Stack as a split layout: big heading + stats on the left, an
 * interactive accordion of categories on the right (hover/click expands a row and its
 * chips pop in). Replays when the section re-enters view; static under reduced motion.
 * Used by app/page.tsx (#stack). Input: skillGroups from data/skills.ts.
 */
import { useState } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import StageItem from "@/components/hero/StageItem";
import type { SkillGroup } from "@/data/skills";

const EASE = [0.16, 1, 0.3, 1] as const;

const chipList: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035, delayChildren: 0.1 } },
};
const chip: Variants = {
  hidden: { opacity: 0, scale: 0.6, y: 10 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 420, damping: 22 } },
};

export default function StackShowcase({ groups }: { groups: SkillGroup[] }) {
  const reduced = useReducedMotionSafe();
  const [active, setActive] = useState(0);
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
      {/* Left: heading + stats */}
      <div className="md:col-span-5">
        <StageItem section="stack" delay={0} y={24}><p className="font-mono text-xs uppercase tracking-widest text-accent">Core Stack</p></StageItem>
        <StageItem section="stack" delay={0.12} y={32}><h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl">The tools I ship with.</h2></StageItem>
        <StageItem section="stack" delay={0.24} y={28}><p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted sm:text-base">
          From SCADA web integrations to cloud deployments — one toolbox across the full
          lifecycle of enterprise systems.
        </p></StageItem>
        <StageItem section="stack" delay={0.36} y={28}><dl className="mt-8 flex gap-8 border-t border-line pt-6">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              Technologies
            </dt>
            <dd className="mt-1 font-display text-4xl font-extrabold text-ink">{total}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              Domains
            </dt>
            <dd className="mt-1 font-display text-4xl font-extrabold text-ink">
              {groups.length}
            </dd>
          </div>
        </dl></StageItem>
      </div>

      {/* Right: accordion */}
      <ul className="md:col-span-7">
        {groups.map((group, i) => {
          const open = active === i;
          return (
            <li key={group.category} className="border-b border-line first:border-t">
            <StageItem section="stack" delay={0.2 + i * 0.12} x={48} y={0}>
            <div
              className="relative"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setActive(i);
              }}
            >
              {open && (
                <motion.span
                  layoutId="stack-bar"
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-full w-0.5 bg-accent"
                  transition={{ duration: reduced ? 0 : 0.35, ease: EASE }}
                />
              )}
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setActive(i)}
                className="flex w-full items-center gap-4 py-4 pl-4 pr-2 text-left sm:py-5"
              >
                <span
                  className={`font-mono text-xs transition-colors ${open ? "text-accent" : "text-ink-subtle"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`flex-1 font-display text-lg font-bold tracking-tight transition-colors sm:text-2xl ${open ? "text-ink" : "text-ink-muted"}`}
                >
                  {group.category}
                </span>
                <span className="font-mono text-xs text-ink-subtle">{group.items.length}</span>
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: open ? 45 : 0 }}
                  transition={{ duration: reduced ? 0 : 0.3 }}
                  className="text-lg leading-none text-ink-muted"
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    key="panel"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.4, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <motion.div
                      variants={reduced ? undefined : chipList}
                      initial="hidden"
                      animate="show"
                      className="flex flex-wrap gap-2 pb-5 pl-4 sm:pl-10"
                    >
                      {group.items.map((skill) => (
                        <motion.span
                          key={skill}
                          variants={reduced ? undefined : chip}
                          whileHover={reduced ? undefined : { y: -3, scale: 1.05 }}
                          whileTap={reduced ? undefined : { scale: 0.96 }}
                          className="cursor-default rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent sm:text-[13px]"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            </StageItem>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
