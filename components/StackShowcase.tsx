"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { SkillGroup } from "@/data/skills";

export default function StackShowcase({ groups }: { groups: SkillGroup[] }) {
  const [active, setActive] = useState(0);
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12">
      <div className="md:col-span-5">
        <p className="font-mono text-xs text-accent">Core stack</p>
        <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
          The tools I ship with
        </h2>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted sm:text-base">
          From SCADA web integrations to cloud deployments, one toolbox across
          the full lifecycle of enterprise systems.
        </p>
        <dl className="mt-8 flex gap-10 border-t border-line pt-6">
          <div>
            <dt className="font-mono text-xs text-ink-subtle">Technologies</dt>
            <dd className="mt-1 font-display text-3xl font-medium tabular-nums text-ink">
              {total}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-ink-subtle">Domains</dt>
            <dd className="mt-1 font-display text-3xl font-medium tabular-nums text-ink">
              {groups.length}
            </dd>
          </div>
        </dl>
      </div>

      <ul className="md:col-span-7">
        {groups.map((group, i) => {
          const open = active === i;
          return (
            <li
              key={group.category}
              className="relative border-b border-line first:border-t"
            >
              {open && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-full w-0.5 bg-accent"
                />
              )}
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setActive(open ? -1 : i)}
                className="flex w-full items-center gap-4 py-4 pr-2 pl-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer sm:py-5"
              >
                <span
                  className={`font-mono text-xs tabular-nums transition-colors duration-150 ${
                    open ? "text-accent" : "text-ink-subtle"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`flex-1 font-display text-lg font-medium tracking-tight transition-colors duration-150 sm:text-xl ${
                    open ? "text-ink" : "text-ink-muted"
                  }`}
                >
                  {group.category}
                </span>
                <span className="font-mono text-xs tabular-nums text-ink-subtle">
                  {group.items.length}
                </span>
                <Plus
                  className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150 ${
                    open ? "rotate-45 text-ink" : ""
                  }`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
              {open && (
                <div className="flex flex-wrap gap-2 pb-5 pl-10 pr-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-xs text-ink"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
