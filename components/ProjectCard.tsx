import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Terminal } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import SpotlightCard from "@/components/SpotlightCard";

interface ProjectCardProps {
  project: ProjectItem;
  priority?: boolean;
}

export default function ProjectCard({
  project,
  priority = false,
}: ProjectCardProps) {
  const isContain = project.imageFit === "contain";

  return (
    <SpotlightCard className="h-full rounded-2xl">
      <Link
        href={`/work/${project.slug}`}
        className="group relative z-10 flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:border-line-strong hover:-translate-y-0.5"
      >
      {/* Visual header */}
      <div
        className={`relative aspect-video w-full overflow-hidden border-b border-line ${
          isContain ? "bg-[#1b1c20]" : "bg-surface-subtle"
        }`}
      >
        {project.imageSrc ? (
          <Image
            src={project.imageSrc}
            alt={`${project.title} preview`}
            fill
            priority={priority}
            unoptimized={project.imageSrc.endsWith(".gif")}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 512px"
            className={`transition-transform duration-500 group-hover:scale-[1.03] ${
              isContain
                ? "object-contain object-center p-2"
                : "object-cover object-top"
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-accent">
                <Terminal className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs text-ink-subtle">
                open-source
              </span>
            </div>
            <div>
              <p className="font-mono text-sm font-semibold text-ink">
                {project.title}
              </p>
              <p className="mt-1 font-mono text-xs text-ink-muted">
                {project.stack.slice(0, 3).join(" · ")}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 font-mono text-xs text-ink-subtle">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>

        <div className="mt-2 flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold tracking-tight text-ink transition-colors group-hover:text-accent">
            {project.title}
          </h3>
          <ArrowUpRight
            className="mt-1 h-4 w-4 shrink-0 text-ink-subtle transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
            aria-hidden="true"
          />
        </div>

        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {project.tagline}
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-line bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-ink-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </Link>
    </SpotlightCard>
  );
}
