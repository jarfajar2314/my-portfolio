import React from "react";
import Link from "next/link";
import FloatingPortrait from "@/components/FloatingPortrait";
import { ArrowRight, ArrowUpRight, FileText, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { getFeaturedProjects } from "@/data/projects";
import { getOpenSourceRepos } from "@/lib/github";
import ProjectCard from "@/components/ProjectCard";
import ExperienceStage from "@/components/ExperienceStage";
import OpenSourceGrid from "@/components/OpenSourceGrid";
import CopyEmailButton from "@/components/CopyEmailButton";
import ScrollReveal from "@/components/ScrollReveal";
import HeroShell from "@/components/hero/HeroShell";
import HeroTitle from "@/components/hero/HeroTitle";
import HeroAboutStage from "@/components/hero/HeroAboutStage";
import StageItem from "@/components/hero/StageItem";
import SectionDots from "@/components/SectionDots";
import MagneticButton from "@/components/hero/MagneticButton";
import StackShowcase from "@/components/StackShowcase";

export default async function Home() {
  const featuredProjects = getFeaturedProjects();
  const openSourceRepos = await getOpenSourceRepos();

  return (
    <main className="flex-1">
      <SectionDots />
      {/* Hero */}
      <HeroAboutStage hero={<HeroShell>
        <div>
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-wider text-accent sm:text-xs sm:tracking-widest animate-fade-in-up">
              {profile.role}
            </p>

            <HeroTitle className="mt-4 font-display text-[1.9rem] leading-[1.12] font-extrabold tracking-tight text-ink sm:mt-5 sm:text-5xl md:text-6xl lg:text-7xl lg:leading-[1.04]">
              {profile.headline}
            </HeroTitle>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-muted sm:mt-5 sm:text-lg animate-fade-in-up animation-delay-200">
              {profile.subheadline}
            </p>

            <div className="mt-7 flex flex-col gap-4 sm:gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center animate-fade-in-up animation-delay-300">
              <MagneticButton className="w-full sm:inline-block sm:w-auto">
                <Link
                  href="/work"
                  className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-medium text-canvas transition-all hover:opacity-90 active:scale-[0.98] sm:w-auto"
                >
                  View Selected Work
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticButton>
              <MagneticButton className="w-full sm:inline-block sm:w-auto">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 text-sm font-medium text-ink transition-all hover:border-line-strong hover:bg-surface-subtle active:scale-[0.98] sm:w-auto"
                >
                  <FileText
                    className="h-4 w-4 text-ink-muted"
                    aria-hidden="true"
                  />
                  Download Resume
                </a>
              </MagneticButton>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-line pt-6 font-mono text-xs text-ink-muted">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-ink"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-ink"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[44px] items-center gap-1 transition-colors hover:text-ink"
              >
                {profile.email}
              </a>
            </div>
          </div>
        </div>
      </HeroShell>} about={

      <div className="mx-auto w-full max-w-5xl px-5 md:px-8"><div className="grid grid-cols-1 items-end gap-10 md:grid-cols-12 md:gap-12">
              <div className="relative mx-auto w-full max-w-[260px] sm:max-w-xs md:col-span-5 md:max-w-none">
                <StageItem start={0.35} end={0.8} delay={0.05} x={-72} y={0}><FloatingPortrait alt={`Portrait of ${profile.fullName}`} /></StageItem>
              </div>
              <div className="md:col-span-7">
                <StageItem start={0.42} end={0.68} delay={0.2} y={24}><p className="font-mono text-xs uppercase tracking-widest text-accent">
                  About
                </p></StageItem>
                <StageItem start={0.48} end={0.76} delay={0.3} y={32}><h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  Pragmatic engineering built for real operational workloads.
                </h2></StageItem>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {profile.about.map((paragraph, i) => (
                    <StageItem key={paragraph} start={0.54 + i * 0.06} end={0.82 + i * 0.06} delay={0.45 + i * 0.15} y={28}><p>{paragraph}</p></StageItem>
                  ))}
                </div>

                <StageItem start={0.68} end={0.98} delay={0.8} y={28}><dl className="mt-8 grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-2">
                  {profile.quickFacts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-ink">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl></StageItem>
              </div>
            </div></div>} stack={<><div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(color-mix(in_srgb,var(--fg)_14%,transparent)_1px,transparent_1px)] bg-[length:22px_22px] [mask-image:radial-gradient(ellipse_70%_70%_at_75%_50%,black,transparent)]" /><div className="relative mx-auto w-full max-w-5xl px-5 md:px-8"><StackShowcase groups={skillGroups} /></div></>} />
      {/* Experience */}
      <section id="experience" className="border-t border-line scroll-mt-16">
        <ExperienceStage />
      </section>

      {/* Education & credentials */}
      <section id="credentials" className="border-t border-line bg-surface/50 snap-section py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <ScrollReveal repeat>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="rounded-xl border border-line bg-surface p-6 md:col-span-5">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Education
                </p>
                <h3 className="mt-2 font-display text-base font-bold text-ink">
                  {profile.education.degree}
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  {profile.education.institution}
                </p>
                <p className="mt-1 font-mono text-xs text-ink-subtle">
                  {profile.education.period} · {profile.education.location}
                </p>
              </div>

              <div className="rounded-xl border border-line bg-surface p-6 md:col-span-7">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Certifications & Honors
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

      {/* Selected Projects */}
      <section
        id="work"
        className="border-t border-line bg-surface/50 snap-section py-16 md:py-24"
      >
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <ScrollReveal repeat>
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Selected Work
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  Featured Case Studies
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors hover:text-accent"
              >
                View all projects
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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

      {/* Open Source */}
      <section id="open-source" className="border-t border-line snap-section py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <ScrollReveal repeat>
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Open Source
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  Plugins, Libraries & Templates
                </h2>
              </div>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors hover:text-accent"
              >
                All repositories
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <OpenSourceGrid repos={openSourceRepos} />
          </ScrollReveal>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="border-t border-line bg-surface/50 snap-section py-16 md:py-24"
      >
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <ScrollReveal repeat>
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 md:p-12">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Contact
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  Let&apos;s connect.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  Always happy to talk full-stack architecture, interactive
                  frontend engineering, or industrial systems. Reach out
                  directly via email or connect on LinkedIn and GitHub.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Send Email
                  </a>
                  <CopyEmailButton email={profile.email} />
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-subtle"
                  >
                    <FileText
                      className="h-4 w-4 text-ink-muted"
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
