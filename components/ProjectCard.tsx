import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Terminal } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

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
    <Link
      href={`/work/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-150 hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <div className="relative aspect-video w-full overflow-hidden border-b border-line bg-surface-subtle">
        {project.imageSrc ? (
          <Image
            src={project.imageSrc}
            alt={`${project.title} preview`}
            fill
            priority={priority}
            unoptimized={project.imageSrc.endsWith(".gif")}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 512px"
            className={
              isContain
                ? "object-contain object-center p-2"
                : "object-cover object-top"
            }
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted">
                <Terminal className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="font-mono text-xs text-ink-subtle">
                Open source
              </span>
            </div>
            <div>
              <p className="font-mono text-sm font-medium text-ink">
                {project.title}
              </p>
              <p className="mt-1 font-mono text-xs text-ink-muted">
                {project.stack.slice(0, 3).join(" · ")}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 font-mono text-xs text-ink-subtle">
          <span>{project.category}</span>
          <span className="tabular-nums">{project.year}</span>
        </div>

        <div className="mt-2 flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-medium tracking-tight text-ink transition-colors duration-150 group-hover:text-accent">
            {project.title}
          </h3>
          <ArrowUpRight
            className="mt-1 h-4 w-4 shrink-0 text-ink-subtle transition-colors duration-150 group-hover:text-accent"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {project.tagline}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-line bg-surface-subtle px-2 py-0.5 font-mono text-xs text-ink-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
