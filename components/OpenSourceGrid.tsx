import React from "react";
import Link from "next/link";
import { ArrowUpRight, GitBranch, Star } from "lucide-react";
import type { HydratedOpenSourceRepo } from "@/lib/github";

interface OpenSourceGridProps {
  repos: HydratedOpenSourceRepo[];
}

export default function OpenSourceGrid({ repos }: OpenSourceGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {repos.map((repo) => (
        <div
          key={repo.repo}
          className="flex h-full flex-col rounded-xl border border-line bg-surface p-6 transition-colors duration-150 hover:border-line-strong"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface-subtle text-ink-muted">
              <GitBranch className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </span>
            {repo.stars > 0 && (
              <span className="inline-flex items-center gap-1 font-mono text-xs tabular-nums text-ink-muted">
                <Star className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                {repo.stars}
              </span>
            )}
          </div>

          <h3 className="mt-4 font-mono text-sm font-medium text-ink">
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
                  className="text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  Notes
                </Link>
              )}
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-accent transition-opacity duration-150 hover:opacity-80"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
