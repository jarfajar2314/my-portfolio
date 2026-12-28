"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const SHOWCASE_ITEMS = [
  {
    index: "01",
    name: "MaintLog",
    slug: "maintenance-workspace",
    domain: "Energy & Industrial",
    caption: "Maintenance activity workspace and reliability KPIs",
    imageSrc: "/images/projects/maintlog/01_executive_overview.png",
  },
  {
    index: "02",
    name: "FlowWatch",
    slug: "leak-detection-system",
    domain: "Pipeline Telemetry",
    caption: "Real-time pipeline telemetry and leak verification",
    imageSrc: "/images/projects/flowwatch/01_command_center.png",
  },
  {
    index: "03",
    name: "HRFlow",
    slug: "company-dashboard",
    domain: "Enterprise Operations",
    caption: "Attendance, capacity, and payroll operations overview",
    imageSrc: "/images/projects/hrflow/01_hr_overview.png",
  },
] as const;

export default function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SHOWCASE_ITEMS[activeIndex] ?? SHOWCASE_ITEMS[0];

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div
        role="tablist"
        aria-label="Featured system previews"
        className="flex items-center gap-1 border-b border-line bg-surface-subtle/60 p-2"
      >
        {SHOWCASE_ITEMS.map((item, i) => {
          const isSelected = i === activeIndex;
          return (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(i)}
              className={`inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer ${
                isSelected
                  ? "border-line-strong bg-surface text-ink"
                  : "border-transparent text-ink-muted hover:text-ink"
              }`}
            >
              <span
                className={`font-mono tabular-nums ${
                  isSelected ? "text-accent" : "text-ink-subtle"
                }`}
              >
                {item.index}
              </span>
              <span className="truncate">{item.name}</span>
            </button>
          );
        })}
      </div>

      <div className="relative aspect-video w-full overflow-hidden bg-surface-subtle">
        <Image
          key={active.imageSrc}
          src={active.imageSrc}
          alt={`${active.name} — ${active.caption}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 520px"
          className="object-cover object-top"
        />
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-3">
        <div className="min-w-0">
          <p className="font-mono text-xs text-ink-subtle">{active.domain}</p>
          <p className="mt-0.5 truncate text-xs text-ink-muted">
            {active.caption}
          </p>
        </div>
        <Link
          href={`/work/${active.slug}`}
          className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-line bg-surface-subtle px-2.5 text-xs font-medium text-ink transition-colors duration-150 hover:border-line-strong hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          View case study
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
