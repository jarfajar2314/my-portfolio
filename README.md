# Fajar Yusuf — Portfolio

Editorial-minimalist portfolio for a Software, Full-Stack & Systems Engineer, built with Next.js App Router, React 19, Tailwind CSS v4, and TypeScript.

## Stack

- **Framework:** Next.js 16 (App Router, ISR)
- **Styling:** Tailwind CSS v4 with light/dark mode (`next-themes`)
- **Typography:** Plus Jakarta Sans, Inter, JetBrains Mono (`next/font/google`)
- **Icons:** `lucide-react`

## Structure

```text
app/
  layout.tsx             # Fonts, ThemeProvider, SEO metadata, Navbar & Footer
  globals.css            # Light/dark design tokens & Tailwind v4 theme
  page.tsx               # Home (Hero, About & Stack, Experience, Selected Work, Open Source, Contact)
  work/page.tsx          # Filterable project archive
  work/[slug]/page.tsx   # Static-generated technical case studies
  sitemap.ts             # Dynamic XML sitemap
  robots.ts              # Robots policy
  not-found.tsx          # Custom 404 page
components/              # Reusable UI components
data/                    # Single source of truth for profile, experience, skills, projects, open source
lib/github.ts            # GitHub repo metadata fetcher with ISR & static fallback
public/
  images/                # Project previews
  resume.pdf             # Drop your latest CV PDF here
```

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables (Optional)

- `NEXT_PUBLIC_SITE_URL`: Canonical production URL (used in OpenGraph, `sitemap.ts`, `robots.ts`).
- `GITHUB_TOKEN`: Personal access token to avoid GitHub API rate limits during ISR fetches (falls back to static metadata if unset).
- `ALLOWED_DEV_ORIGINS`: Comma-separated origins for Next.js dev mode.

## Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deployment

Designed for **Vercel** (native support for App Router and ISR). Place your latest CV at `public/resume.pdf` before deploying so all Resume links resolve directly.
