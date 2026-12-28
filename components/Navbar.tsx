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
  { name: "Open source", href: "/#open-source" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 md:px-8"
      >
        <Link
          href="/"
          className="font-display text-base font-medium tracking-tight text-ink transition-colors duration-150 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {profile.name}
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const isActive =
              item.href === "/work" && pathname.startsWith("/work");

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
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

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("open-command-palette"))
              }
              aria-label="Open command palette"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-2.5 text-xs text-ink-muted transition-colors duration-150 hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <kbd className="rounded border border-line bg-surface-subtle px-1.5 py-0.5 font-mono text-xs text-ink-subtle">
                ⌘K
              </kbd>
            </button>
            <ThemeToggle />
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-ink px-3.5 text-sm font-medium text-canvas transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <FileText className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Resume
            </a>
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new Event("open-command-palette"))
            }
            aria-label="Open command palette"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition-colors duration-150 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            <Search className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition-colors duration-150 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            {isMobileMenuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="border-t border-line bg-canvas px-6 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex h-11 items-center rounded-lg px-3 text-sm font-medium text-ink-muted transition-colors duration-150 hover:bg-surface-subtle hover:text-ink"
              >
                {item.name}
              </Link>
            ))}
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-ink px-4 text-sm font-medium text-canvas transition-opacity duration-150 hover:opacity-90"
            >
              <FileText className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Download resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
