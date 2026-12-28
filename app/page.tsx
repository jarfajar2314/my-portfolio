import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { getFeaturedProjects } from "@/data/projects";
import { getOpenSourceRepos } from "@/lib/github";
import FloatingPortrait from "@/components/FloatingPortrait";
import ProjectCard from "@/components/ProjectCard";
import ExperienceStage from "@/components/ExperienceStage";
import OpenSourceGrid from "@/components/OpenSourceGrid";
import CopyEmailButton from "@/components/CopyEmailButton";
import ScrollReveal from "@/components/ScrollReveal";
import HeroShell from "@/components/hero/HeroShell";
import HeroTitle from "@/components/hero/HeroTitle";
import HeroShowcase from "@/components/hero/HeroShowcase";
import StackShowcase from "@/components/StackShowcase";

export default async function Home() {
  const featuredProjects = getFeaturedProjects();
  const openSourceRepos = await getOpenSourceRepos();

  return (
    <main className="flex-1">
      {/* Hero */}
      <HeroShell id="hero">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-accent animate-fade-in-up">
              {profile.role}
            </p>

            <HeroTitle className="mt-4 font-display text-4xl leading-[1.08] font-medium tracking-[-0.025em] text-ink sm:text-5xl animate-fade-in-up animation-delay-100">
              {profile.headline}
            </HeroTitle>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg animate-fade-in-up animation-delay-200">
              {profile.subheadline}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center animate-fade-in-up animation-delay-300">
              <Link
                href="/work"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-ink px-5 text-sm font-medium text-canvas transition-[background-color,border-color,opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
              >
                View selected work
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface px-5 text-sm font-medium text-ink transition-[background-color,border-color,opacity,transform] duration-150 hover:border-line-strong hover:bg-surface-subtle active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
              >
                <FileText
                  className="h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Download resume
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 font-mono text-xs text-ink-muted">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1 transition-colors duration-150 hover:text-ink"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1 transition-colors duration-150 hover:text-ink"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-8 items-center transition-colors duration-150 hover:text-ink"
              >
                {profile.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 animate-fade-in-up animation-delay-200">
            <HeroShowcase />
          </div>
        </div>
      </HeroShell>

      {/* About */}
      <section
        id="about"
        className="border-t border-line bg-surface/50 py-20 scroll-mt-16 md:py-24"
      >
        <div className="mx-auto max-w-5xl px-6 md:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
              <div className="mx-auto w-full max-w-[260px] sm:max-w-xs md:col-span-5 md:max-w-none">
                <FloatingPortrait alt={`Portrait of ${profile.fullName}`} />
              </div>
              <div className="md:col-span-7">
                <p className="font-mono text-xs text-accent">About</p>
                <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
                  Pragmatic engineering built for real operational workloads
                </h2>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {profile.about.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-2">
                  {profile.quickFacts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="font-mono text-xs text-ink-subtle">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-ink">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stack */}
      <section id="stack" className="border-t border-line py-20 scroll-mt-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6 md:px-8">
          <ScrollReveal>
            <StackShowcase groups={skillGroups} />
          </ScrollReveal>
        </div>
      </section>

      {/* Experience */}
      <section
        id="experience"
        className="border-t border-line bg-surface/50 scroll-mt-16"
      >
        <ExperienceStage />
      </section>

      {/* Education & credentials */}
      <section
        id="credentials"
        className="border-t border-line py-20 scroll-mt-16 md:py-24"
      >
        <div className="mx-auto max-w-5xl px-6 md:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="rounded-xl border border-line bg-surface p-6 md:col-span-5">
                <p className="font-mono text-xs text-accent">Education</p>
                <h3 className="mt-2 font-display text-base font-medium text-ink">
                  {profile.education.degree}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  {profile.education.institution}
                </p>
                <p className="mt-1 font-mono text-xs tabular-nums text-ink-subtle">
                  {profile.education.period} · {profile.education.location}
                </p>
              </div>

              <div className="rounded-xl border border-line bg-surface p-6 md:col-span-7">
                <p className="font-mono text-xs text-accent">
                  Certifications & honors
                </p>
                <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                  {profile.credentials.map((credential) => (
                    <li key={credential} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{credential}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Selected work */}
      <section
        id="work"
        className="border-t border-line bg-surface/50 py-20 scroll-mt-16 md:py-24"
      >
        <div className="mx-auto max-w-5xl px-6 md:px-8">
          <ScrollReveal>
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs text-accent">Selected work</p>
                <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
                  Featured case studies
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors duration-150 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                View all projects
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {featuredProjects.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  priority={index < 2}
                />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Open source */}
      <section
        id="open-source"
        className="border-t border-line py-20 scroll-mt-16 md:py-24"
      >
        <div className="mx-auto max-w-5xl px-6 md:px-8">
          <ScrollReveal>
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs text-accent">Open source</p>
                <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
                  Plugins, libraries & templates
                </h2>
              </div>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors duration-150 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                All repositories
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
            <OpenSourceGrid repos={openSourceRepos} />
          </ScrollReveal>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="border-t border-line bg-surface/50 py-20 scroll-mt-16 md:py-24"
      >
        <div className="mx-auto max-w-5xl px-6 md:px-8">
          <ScrollReveal>
            <div className="rounded-xl border border-line bg-surface p-6 sm:p-8 md:p-12">
              <div className="max-w-2xl">
                <p className="font-mono text-xs text-accent">Contact</p>
                <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
                  Get in touch
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  Always happy to talk full-stack architecture, interactive
                  frontend engineering, or industrial systems. Reach out
                  directly via email or connect on LinkedIn and GitHub.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-medium text-canvas transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    Send email
                  </a>
                  <CopyEmailButton email={profile.email} />
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors duration-150 hover:border-line-strong hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <FileText
                      className="h-4 w-4 text-ink-muted"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    Resume PDF
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
