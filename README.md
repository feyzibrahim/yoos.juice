# YOOS — Marketing Website

Marketing website for **YOOS**, a fresh-pressed raw sugarcane juice and craft beverage brand. Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## Brand & Design Documentation

Before modifying layouts, copy, or visual styles, review the brand source of truth:

- **[docs/YOOS Brand Snapshot.pdf](docs/YOOS%20Brand%20Snapshot.pdf)** — Official brand identity (logo family, exact colour values, 40/25/20/15 colour balance, Cane Grain pattern).
- **[design.md](design.md)** — Web design system, CSS custom properties, typography scale, component patterns, and page layout blueprint.
- **[agents.md](agents.md)** — Engineering and brand guardrails for contributors and AI agents.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Typography:** `Archivo Black` (display) & `Plus Jakarta Sans` (body) via `next/font/google`

## Getting Started

```bash
# Install dependencies
npm install

# Run the local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server with Turbopack |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run lint` | Run ESLint across the project |

## Project Structure

```text
├── docs/
│   └── YOOS Brand Snapshot.pdf       # Authoritative brand guidelines
├── src/
│   ├── app/
│   │   ├── globals.css               # YOOS colour tokens & Tailwind v4 @theme
│   │   ├── icon.svg                  # YO/OS Badge favicon (Gallery on Mulberry)
│   │   ├── layout.tsx                # Root layout, Google Fonts, SEO metadata
│   │   └── page.tsx                  # YOOS marketing landing page
│   ├── components/
│   │   └── brand/
│   │       ├── YoosMarks.tsx         # Primary Wordmark, Script, and YO/OS Badge
│   │       └── CaneGrainPattern.tsx  # Cane Grain pattern band (4 colourways)
│   └── data/
│       └── site.ts                   # Centralized copy & menu/location placeholders
├── agents.md                         # Brand & coding guardrails
├── design.md                         # Full web design system
└── next.config.ts                    # Next.js configuration
```

## Brand Guardrails (Quick Reference)

- **Exact Palette Only:** Tidal (`#E8F9A2` / `#F4FCD6`), Gallery (`#EFEFEF`), Mulberry Wood (`#5F0032` / `#3D0020`), Lavender Rose (`#EAA2E5` / `#F6D3F3`).
- **40 / 25 / 20 / 15 Balance:** ~40% Tidal, 25% Gallery, 20% Mulberry, 15% Lavender across full-page layouts.
- **Logo Family:** Use **Primary Wordmark (`YOOS`)** as the default logo with open letter interiors; use **Script (`Yoos`)** only for playful stickers/accents; use **YO/OS Badge** for small/square spaces.
- **Pattern Restraint:** At most one **Cane Grain** or **Checker** band per layout, never full-screen behind raw body copy—always frame overlaid content inside a solid rounded card.

## Pre-Launch Checklist

- Replace placeholder menu items, locations, opening hours, and social handles marked `TODO:` in [src/data/site.ts](src/data/site.ts).
- Swap starter vector paths in [src/components/brand/YoosMarks.tsx](src/components/brand/YoosMarks.tsx) with final studio SVG exports if supplied.
- Replace the hero cup photography slot in [src/app/page.tsx](src/app/page.tsx) with final daylight product photography.
