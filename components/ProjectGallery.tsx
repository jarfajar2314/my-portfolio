"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { ProjectGalleryItem } from "@/data/projects";

interface ProjectGalleryProps {
  items: ProjectGalleryItem[];
  projectTitle: string;
  imageFit?: "cover" | "contain";
}

export default function ProjectGallery({
  items,
  projectTitle,
  imageFit = "cover",
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const isContain = imageFit === "contain";
  const total = items.length;
  const activeItem = items[activeIndex] ?? items[0];

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
      } else if (event.key === "ArrowLeft") {
        goPrev();
      } else if (event.key === "ArrowRight") {
        goNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, goPrev, goNext]);

  if (!activeItem) {
    return null;
  }

  const counterLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    total
  ).padStart(2, "0")}`;

  return (
    <div className="space-y-3">
      {/* Main Preview */}
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="group relative aspect-video w-full overflow-hidden bg-surface-subtle">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Open fullscreen preview: ${activeItem.caption}`}
            className="relative block h-full w-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
          >
            <Image
              key={activeItem.src}
              src={activeItem.src}
              alt={`${projectTitle} — ${activeItem.caption}`}
              fill
              priority={activeIndex === 0}
              unoptimized={activeItem.src.endsWith(".gif")}
              sizes="(max-width: 896px) 100vw, 896px"
              className={
                isContain
                  ? "object-contain object-center p-2"
                  : "object-cover object-top"
              }
            />
            <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/70 px-2.5 py-1.5 font-mono text-xs text-white opacity-90 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
              <Maximize2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Expand
            </span>
          </button>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous screenshot"
                className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-black/65 text-white opacity-0 backdrop-blur-sm transition-[opacity,background-color] duration-150 hover:bg-black/85 focus-visible:opacity-100 group-hover:opacity-100"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next screenshot"
                className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-black/65 text-white opacity-0 backdrop-blur-sm transition-[opacity,background-color] duration-150 hover:bg-black/85 focus-visible:opacity-100 group-hover:opacity-100"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Caption Bar */}
        <div className="flex flex-col gap-2 border-t border-line bg-surface px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
            {activeItem.caption}
          </p>
          <div className="flex shrink-0 items-center gap-3">
            <span className="font-mono text-xs tabular-nums text-ink-subtle">
              {counterLabel}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-line bg-surface-subtle px-2.5 font-mono text-xs text-ink-muted transition-colors duration-150 hover:border-line-strong hover:text-ink"
            >
              <Maximize2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Fullscreen
            </button>
          </div>
        </div>
      </div>

      {/* Thumbnail Strip */}
      {total > 1 && (
        <div
          role="tablist"
          aria-label={`${projectTitle} screenshots`}
          className="grid grid-cols-3 gap-2 sm:grid-cols-6"
        >
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View screenshot ${index + 1}: ${item.caption}`}
                onClick={() => setActiveIndex(index)}
                className={`group relative aspect-video overflow-hidden rounded-lg border bg-surface-subtle transition-[border-color,opacity] duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? "border-accent ring-2 ring-accent/25"
                    : "border-line opacity-70 hover:border-line-strong hover:opacity-100"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.caption}
                  fill
                  unoptimized={item.src.endsWith(".gif")}
                  sizes="(max-width: 640px) 33vw, 150px"
                  className={
                    isContain
                      ? "object-contain object-center p-0.5"
                      : "object-cover object-top"
                  }
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} fullscreen gallery`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 p-4 backdrop-blur-sm sm:p-6 md:p-10"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative flex w-full max-w-6xl flex-col gap-3"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 text-white">
              <div className="flex items-center gap-3 font-mono text-xs tabular-nums text-zinc-300">
                <span>{counterLabel}</span>
                <span className="hidden text-zinc-500 sm:inline">·</span>
                <span className="hidden truncate text-zinc-300 sm:inline">
                  {projectTitle}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen preview"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors duration-150 hover:bg-white/20"
              >
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            {/* Lightbox Image */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/15 bg-zinc-950">
              <Image
                key={`lightbox-${activeItem.src}`}
                src={activeItem.src}
                alt={`${projectTitle} — ${activeItem.caption}`}
                fill
                unoptimized={activeItem.src.endsWith(".gif")}
                sizes="100vw"
                className="object-contain"
              />

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous screenshot"
                    className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-black/70 text-white transition-colors duration-150 hover:bg-black/90"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next screenshot"
                    className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-black/70 text-white transition-colors duration-150 hover:bg-black/90"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <p className="text-center text-xs leading-relaxed text-zinc-300 sm:text-sm">
              {activeItem.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
