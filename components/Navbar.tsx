"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Menu, Search, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

const navItems = [
  { name: "Experience", href: "/#experience" },
  { name: "Work", href: "/work" },
  { name: "Open Source", href: "/#open-source" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 md:px-8"
      >
        <Link
          href="/"
          className="font-display text-base font-bold tracking-tight text-ink transition-colors hover:text-accent"
        >
          {profile.name}
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isActive =
              item.href === "/work" && pathname.startsWith("/work");

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-ink underline decoration-accent decoration-2 underline-offset-8"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.name}
              </Link>
            );
          })}

          <div className="h-4 w-px bg-line" aria-hidden="true" />

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("open-command-palette"))
              }
              aria-label="Open command palette"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-2.5 font-mono text-xs text-ink-muted transition-colors hover:border-line-strong hover:text-ink cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <kbd className="text-[11px] text-ink-subtle">⌘K</kbd>
            </button>
            <ThemeToggle />
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-3.5 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </a>
          </div>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new Event("open-command-palette"))
            }
            aria-label="Open command palette"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted hover:text-ink cursor-pointer"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted hover:text-ink cursor-pointer"
          >
            {isMobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="border-t border-line bg-canvas px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink"
              >
                {item.name}
              </Link>
            ))}
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-canvas"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
