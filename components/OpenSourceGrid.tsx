import React from "react";
import Link from "next/link";
import { ArrowUpRight, GitBranch, Star } from "lucide-react";
import type { HydratedOpenSourceRepo } from "@/lib/github";
import SpotlightCard from "@/components/SpotlightCard";

interface OpenSourceGridProps {
  repos: HydratedOpenSourceRepo[];
}

export default function OpenSourceGrid({ repos }: OpenSourceGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {repos.map((repo) => (
        <SpotlightCard
          key={repo.repo}
          className="h-full rounded-2xl border border-line bg-surface transition-all duration-300 hover:border-line-strong hover:-translate-y-0.5"
        >
          <div className="relative z-10 flex h-full flex-col p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface-subtle text-accent">
              <GitBranch className="h-4 w-4" aria-hidden="true" />
            </span>
            {repo.stars > 0 && (
              <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted">
                <Star className="h-3.5 w-3.5" aria-hidden="true" />
                {repo.stars}
              </span>
            )}
          </div>

          <h3 className="mt-4 font-mono text-sm font-semibold text-ink">
            {repo.repo}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {repo.description}
          </p>

          <div className="mt-auto flex items-center justify-between gap-3 pt-5 font-mono text-xs text-ink-subtle">
            <div className="flex items-center gap-2">
              <span>{repo.language}</span>
              {repo.license && (
                <>
                  <span>·</span>
                  <span>{repo.license}</span>
                </>
              )}
            </div>

            <div className="flex items-center gap-3">
              {repo.caseStudySlug && (
                <Link
                  href={`/work/${repo.caseStudySlug}`}
                  className="text-ink-muted transition-colors hover:text-ink"
                >
                  Notes
                </Link>
              )}
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-accent transition-opacity hover:opacity-80"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
          </div>
        </SpotlightCard>
      ))}
    </div>
  );
}
