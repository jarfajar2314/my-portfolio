"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  Copy,
  FileText,
  FolderGit2,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

interface CommandItem {
  id: string;
  label: string;
  group: "Navigation" | "Case Studies" | "Actions";
  keywords: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  run: () => void;
}

export default function CommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const closePalette = () => {
    setOpen(false);
    setQuery("");
    setSelectedIndex(0);
  };

  const commands = useMemo<CommandItem[]>(() => {
    const navCommands: CommandItem[] = [
      {
        id: "nav-home",
        label: "Go to Home",
        group: "Navigation",
        keywords: "home top start",
        icon: ArrowRight,
        run: () => {
          router.push("/");
          closePalette();
        },
      },
      {
        id: "nav-experience",
        label: "Jump to Experience",
        group: "Navigation",
        keywords: "experience work history career",
        icon: ArrowRight,
        run: () => {
          router.push("/#experience");
          closePalette();
        },
      },
      {
        id: "nav-work",
        label: "Browse All Work",
        group: "Navigation",
        keywords: "projects archive portfolio work",
        icon: ArrowRight,
        run: () => {
          router.push("/work");
          closePalette();
        },
      },
      {
        id: "nav-oss",
        label: "Jump to Open Source",
        group: "Navigation",
        keywords: "open source github repositories",
        icon: ArrowRight,
        run: () => {
          router.push("/#open-source");
          closePalette();
        },
      },
      {
        id: "nav-contact",
        label: "Jump to Contact",
        group: "Navigation",
        keywords: "contact email linkedin",
        icon: ArrowRight,
        run: () => {
          router.push("/#contact");
          closePalette();
        },
      },
    ];

    const projectCommands: CommandItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      label: project.title,
      group: "Case Studies",
      keywords: `${project.title} ${project.category} ${project.stack.join(" ")}`,
      icon: FolderGit2,
      run: () => {
        router.push(`/work/${project.slug}`);
        closePalette();
      },
    }));

    const actionCommands: CommandItem[] = [
      {
        id: "action-resume",
        label: "Open Resume PDF",
        group: "Actions",
        keywords: "resume cv pdf download",
        icon: FileText,
        run: () => {
          window.open(profile.resumeUrl, "_blank", "noopener,noreferrer");
          closePalette();
        },
      },
      {
        id: "action-copy-email",
        label: `Copy Email (${profile.email})`,
        group: "Actions",
        keywords: "email copy mail contact",
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopiedNotice(true);
            setTimeout(() => setCopiedNotice(false), 1800);
          } catch {
            window.location.href = `mailto:${profile.email}`;
          }
          closePalette();
        },
      },
      {
        id: "action-theme",
        label:
          resolvedTheme === "dark"
            ? "Switch to Light Mode"
            : "Switch to Dark Mode",
        group: "Actions",
        keywords: "theme dark light mode toggle",
        icon: resolvedTheme === "dark" ? Sun : Moon,
        run: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          closePalette();
        },
      },
    ];

    return [...navCommands, ...projectCommands, ...actionCommands];
  }, [resolvedTheme, router, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = filtered[selectedIndex] ?? filtered[0];
      target?.run();
    }
  };

  return (
    <>
      {copiedNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-[70] rounded-lg border border-line bg-ink px-3.5 py-2 font-mono text-xs text-canvas shadow-lg"
        >
          Email copied to clipboard
        </div>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onClick={closePalette}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/50 px-4 pt-[14vh] backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-line bg-surface shadow-lg"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <Search className="h-4 w-4 text-ink-subtle" strokeWidth={1.5} aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Search"
                className="w-full bg-transparent text-sm text-ink placeholder:text-ink-subtle focus:outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                aria-label="Close command palette"
                className="rounded-md p-1 text-ink-subtle transition-colors duration-150 hover:bg-surface-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center font-mono text-xs text-ink-subtle">
                  No matching commands
                </p>
              ) : (
                filtered.map((item, index) => {
                  const Icon = item.icon;
                  const isSelected = index === selectedIndex;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(index)}
                      onClick={item.run}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors duration-150 cursor-pointer ${
                        isSelected
                          ? "bg-accent-soft text-ink"
                          : "text-ink-muted hover:bg-surface-subtle hover:text-ink"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon
                          strokeWidth={1.5}
                          className={`h-4 w-4 ${
                            isSelected ? "text-accent" : "text-ink-subtle"
                          }`}
                        />
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono text-xs text-ink-subtle">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line bg-surface-subtle/50 px-4 py-2 font-mono text-xs text-ink-subtle">
              <span>↑↓ navigate · ↵ select</span>
              <span>Esc close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
