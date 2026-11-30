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
      <article className="mx-auto max-w-4xl px-5 pt-12 pb-20 md:px-8 md:pt-16 md:pb-24">
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to all work
        </Link>

        {/* Header */}
        <header className="mt-8 border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-subtle">
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
            <span>·</span>
            <span>{project.role}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl md:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-1.5">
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
                  className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
                >
                  View Repository
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-line-strong"
                >
                  Live Demo
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.ndaNote && (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-subtle px-3 py-1.5 font-mono text-xs text-ink-muted">
                  <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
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
            <div
              className={`overflow-hidden rounded-2xl border border-line ${
                project.imageFit === "contain" ? "bg-[#1b1c20]" : "bg-surface-subtle"
              }`}
            >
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
            <div className="overflow-hidden rounded-2xl border border-line bg-surface-subtle">
              <div className="flex items-center justify-between p-8 md:p-10">
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface text-accent">
                    <Terminal className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-sm font-semibold text-ink">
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
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
              01 · Overview & Problem
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink">
              {project.summary}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {project.problem}
            </p>
          </ScrollReveal>

          <ScrollReveal className="border-t border-line pt-10">
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
              02 · Architecture & Key Decisions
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
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
              03 · Engineering Highlights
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
            <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
              04 · Outcome & Impact
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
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
              className="group flex flex-col rounded-xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
            >
              <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-subtle">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous
              </span>
              <span className="mt-1.5 font-display text-base font-bold text-ink transition-colors group-hover:text-accent">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex flex-col items-end rounded-xl border border-line bg-surface p-5 text-right transition-colors hover:border-line-strong"
            >
              <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-subtle">
                Next
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-1.5 font-display text-base font-bold text-ink transition-colors group-hover:text-accent">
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
