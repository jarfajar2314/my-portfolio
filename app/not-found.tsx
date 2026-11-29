import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-5 py-24">
      <div className="max-w-md text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          404 · Not Found
        </p>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          The page or case study you requested does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </Link>
      </div>
    </main>
  );
}
