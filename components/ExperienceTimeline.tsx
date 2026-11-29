import React from "react";
import { experience } from "@/data/experience";

export default function ExperienceTimeline() {
  return (
    <div className="divide-y divide-line border-t border-b border-line">
      {experience.map((item) => (
        <article
          key={item.id}
          className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
        >
          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
              {item.period}
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-ink">
              {item.role}
            </h3>
            {item.previousRole && (
              <p className="mt-0.5 font-mono text-[11px] text-ink-subtle">
                Previously: {item.previousRole}
              </p>
            )}
            <p className="mt-1 text-sm font-medium text-accent">
              {item.company}
            </p>
            <p className="mt-0.5 text-xs text-ink-subtle">{item.location}</p>
          </div>

          <div className="md:col-span-8">
            <p className="text-sm leading-relaxed text-ink-muted">
              {item.summary}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted">
              {item.highlights.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {item.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-line bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
