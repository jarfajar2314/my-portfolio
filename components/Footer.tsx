import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-col gap-1.5">
          <span className="font-display text-sm font-medium text-ink">
            {profile.name}
          </span>
          <span className="text-xs text-ink-muted">
            © {new Date().getFullYear()} {profile.fullName}. All rights reserved.
          </span>
          <a
            href={`mailto:${profile.email}`}
            className="mt-1 font-mono text-xs text-ink-muted transition-colors duration-150 hover:text-accent"
          >
            {profile.email}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted">
          <Link href="/work" className="py-1.5 transition-colors duration-150 hover:text-ink">
            Work
          </Link>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1.5 transition-colors duration-150 hover:text-ink"
          >
            Resume
          </a>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1.5 transition-colors duration-150 hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1.5 transition-colors duration-150 hover:text-ink"
          >
            LinkedIn
          </a>
          <a
            href={profile.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1.5 transition-colors duration-150 hover:text-ink"
          >
            Instagram
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 py-1.5 font-mono text-xs text-ink-subtle transition-colors duration-150 hover:text-ink"
          >
            <ArrowUp className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
