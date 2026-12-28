"use client";

import React, { useState } from "react";
import type { ProjectItem, ProjectType } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

interface WorkGridProps {
  projects: ProjectItem[];
}

type FilterValue = "all" | ProjectType;

const filters: { label: string; value: FilterValue }[] = [
  { label: "All", value: "all" },
  { label: "Industrial & Enterprise", value: "industrial" },
  { label: "Personal & Open Source", value: "personal" },
];

export default function WorkGrid({ projects }: WorkGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.type === activeFilter);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by type"
        className="-mx-5 mb-8 flex flex-nowrap gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
      >
        {filters.map((filter) => {
          const isSelected = activeFilter === filter.value;
          const count =
            filter.value === "all"
              ? projects.length
              : projects.filter((p) => p.type === filter.value).length;

          return (
            <button
              key={filter.value}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveFilter(filter.value)}
              className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border px-3.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer sm:h-9 ${
                isSelected
                  ? "border-ink bg-ink text-canvas"
                  : "border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              <span>{filter.label}</span>
              <span
                className={`font-mono text-xs tabular-nums ${
                  isSelected ? "opacity-75" : "text-ink-subtle"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            priority={index < 2}
          />
        ))}
      </div>
    </div>
  );
}
