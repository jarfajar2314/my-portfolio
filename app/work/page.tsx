import type { Metadata } from "next";
import React from "react";
import { Mail } from "lucide-react";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import WorkGrid from "@/components/WorkGrid";
import ScrollReveal from "@/components/ScrollReveal";
import CopyEmailButton from "@/components/CopyEmailButton";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Case studies across industrial automation, real-time telemetry dashboards, enterprise platforms, and open-source TypeScript tools.",
};

export default function WorkPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto max-w-5xl px-6 pt-16 pb-12 md:px-8 md:pt-20 md:pb-16">
        <ScrollReveal>
          <p className="font-mono text-xs text-accent">Archive</p>
          <h1 className="mt-2 font-display text-3xl font-medium tracking-[-0.025em] text-ink sm:text-4xl md:text-5xl">
            Selected work & case studies
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
            A curated set of NDA-safe industrial and enterprise systems
            alongside open-source TypeScript libraries and templates.
          </p>
        </ScrollReveal>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20 md:px-8 md:pb-24">
        <ScrollReveal>
          <WorkGrid projects={projects} />
        </ScrollReveal>
      </section>

      <section className="border-t border-line bg-surface/50 py-16">
        <ScrollReveal className="mx-auto flex max-w-5xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <h2 className="font-display text-xl font-medium tracking-tight text-ink">
              Want to discuss architecture or a role?
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Happy to walk through system designs, trade-offs, and code
              samples.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-medium text-canvas transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Email me
            </a>
            <CopyEmailButton email={profile.email} />
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
