import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ScrollReveal from "@/components/ScrollReveal";

export default function ExperienceStage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20 md:px-8 md:py-24">
      <ScrollReveal>
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs text-accent">Experience</p>
            <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
              Work history
            </h2>
          </div>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors duration-150 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Full CV (PDF)
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
        <ExperienceTimeline />
      </ScrollReveal>
    </div>
  );
}
