import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Lock,
  Terminal,
} from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import ScrollReveal from "@/components/ScrollReveal";
import ProjectGallery from "@/components/ProjectGallery";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <main className="flex-1">
      <article className="mx-auto max-w-4xl px-6 pt-12 pb-20 md:px-8 md:pt-16 md:pb-24">
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors duration-150 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          Back to all work
        </Link>

        {/* Header */}
        <header className="mt-8 border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-subtle">
            <span>{project.category}</span>
            <span>·</span>
            <span className="tabular-nums">{project.year}</span>
            <span>·</span>
            <span>{project.role}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-medium tracking-[-0.025em] text-ink sm:text-4xl md:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-line bg-surface-subtle px-2.5 py-1 font-mono text-xs text-ink-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          {(project.repoUrl || project.liveUrl || project.ndaNote) && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-ink px-4 text-sm font-medium text-canvas transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  View repository
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors duration-150 hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Live demo
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
              {project.ndaNote && (
                <span className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-subtle px-3 py-2 font-mono text-xs text-ink-muted">
                  <Lock className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  {project.ndaNote}
                </span>
              )}
            </div>
          )}
        </header>

        {/* Hero Visual / Interactive Gallery */}
        <div className="mt-8">
          {project.gallery && project.gallery.length > 0 ? (
            <ProjectGallery
              items={project.gallery}
              projectTitle={project.title}
              imageFit={project.imageFit}
            />
          ) : project.imageSrc ? (
            <div className="overflow-hidden rounded-xl border border-line bg-surface-subtle">
              <div className="relative aspect-video w-full">
                <Image
                  src={project.imageSrc}
                  alt={`${project.title} overview`}
                  fill
                  priority
                  unoptimized={project.imageSrc.endsWith(".gif")}
                  sizes="(max-width: 896px) 100vw, 896px"
                  className={
                    project.imageFit === "contain"
                      ? "object-contain object-center p-2"
                      : "object-cover object-top"
                  }
                />
              </div>
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-line bg-surface-subtle">
              <div className="flex items-center justify-between p-8 md:p-10">
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted">
                    <Terminal className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-sm font-medium text-ink">
                      {project.title}
                    </p>
                    <p className="font-mono text-xs text-ink-muted">
                      Open-source repository · {project.stack.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Case Study Body */}
        <div className="mt-12 space-y-12">
          <ScrollReveal>
            <h2 className="font-mono text-xs tabular-nums text-accent">
              01 · Overview & problem
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink">
              {project.summary}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {project.problem}
            </p>
          </ScrollReveal>

          <ScrollReveal className="border-t border-line pt-10">
            <h2 className="font-mono text-xs tabular-nums text-accent">
              02 · Architecture & key decisions
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {project.architecture.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal className="border-t border-line pt-10">
            <h2 className="font-mono text-xs tabular-nums text-accent">
              03 · Engineering highlights
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal className="border-t border-line pt-10">
            <h2 className="font-mono text-xs tabular-nums text-accent">
              04 · Outcome & impact
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.impact.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-line bg-surface p-5 text-sm leading-relaxed text-ink-muted"
                >
                  {item}
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Case study pagination"
          className="mt-16 grid grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              href={`/work/${prevProject.slug}`}
              className="group flex flex-col rounded-xl border border-line bg-surface p-5 transition-colors duration-150 hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-subtle">
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                Previous
              </span>
              <span className="mt-1.5 font-display text-base font-medium text-ink transition-colors duration-150 group-hover:text-accent">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex flex-col items-end rounded-xl border border-line bg-surface p-5 text-right transition-colors duration-150 hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-subtle">
                Next
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="mt-1.5 font-display text-base font-medium text-ink transition-colors duration-150 group-hover:text-accent">
                {nextProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </article>
    </main>
  );
}
