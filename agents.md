# YOOS Marketing Website — Agent Instructions (`agents.md`)

This repository is for the **YOOS** marketing website—a bold, modern sugarcane juice and craft beverage brand. Read this file and [design.md](design.md) before making any design, copy, or code changes.

---

## 1. Source of Truth

1. **Brand Guidelines PDF:** [docs/YOOS Brand Snapshot.pdf](docs/YOOS%20Brand%20Snapshot.pdf) — authoritative brand identity (logos, exact hex values, 40/25/20/15 colour balance, Cane Grain pattern).
2. **Web Design System:** [design.md](design.md) — web tokens, typography scale, component patterns, and page layout blueprint derived from the PDF.

Whenever there is a visual ambiguity, defer to `design.md` and `docs/YOOS Brand Snapshot.pdf` rather than inventing generic SaaS styling.

---

## 2. Non-Negotiable Brand Guardrails

Every agent editing UI, CSS, assets, or layouts **must** obey these rules:

- **Use exact brand hex tokens only:**
  - Tidal `#E8F9A2` (Soft Tidal `#F4FCD6`)
  - Mulberry Wood `#5F0032` (Deep Mulberry `#3D0020`)
  - Lavender Rose `#EAA2E5` (Soft Lavender `#F6D3F3`)
  - Gallery `#EFEFEF`
  - Utility Black `#000000` / White `#FFFFFF` only where specified.
  - **Do not** introduce off-brand accent colours, rainbow gradients, or generic Tailwind grays/blues.
- **Respect the 40 / 25 / 20 / 15 Colour Balance:**
  - Roughly **40% Tidal**, **25% Gallery**, **20% Mulberry**, **15% Lavender** across any full page layout.
- **Logo family rules:**
  - **Primary Wordmark (`YOOS`)** is the default logo (navbar, hero, footer).
  - **Script (`Yoos`)** is for playful accents and stickers **only**—never use it as the primary header logo.
  - **YO/OS Badge** is for small/square spaces (favicon, app icon, stamps, seals, footer emblem).
  - **One ink only:** All marks use a single ink colour picked for contrast, and the Primary Wordmark's letters stay open in the background colour.
- **Pattern rules (Cane Grain & Checker):**
  - Use at most **one pattern band or one panel per layout**.
  - **Never** place Cane Grain or Checker full-screen behind readable body text.
  - Any logo, heading, or CTA placed over Cane Grain must sit inside a solid, rounded-corner surface card (e.g., Gallery `#EFEFEF` or Mulberry `#5F0032`) with generous padding.
- **Shape & Elevation:**
  - Use clean, bold colour-blocking and generous rounded corners (`16px`–`24px`).
  - Avoid soft/muddy blur drop shadows (`box-shadow: 0 20px 40px rgba(0,0,0,0.15)`). If depth is needed, use crisp borders or flat tactile extrusion shadows (`0 4px 0 #5F0032`) echoing the Primary Wordmark.

---

## 3. Brand Voice & Copywriting

Match the crisp, punchy, confident tone of the Brand Snapshot (*"Three marks. Use the right one for the space."*, *"One ink only, picked for contrast."*):

- **Short & Punchy:** Favor tight 2–5 word uppercase headlines and crisp 1–2 sentence descriptions.
- **Playful, Not Corny:** Energetic, modern, and refreshing—avoid generic corporate fluff (*"synergistic beverage experience"* or *"elevate your hydration journey"*).
- **Tactile & Real:** Focus on fresh sugarcane, crisp flavours, bright ingredients, and real craft.

---

## 4. Content & Placeholder Policy

`docs/YOOS Brand Snapshot.pdf` defines the **visual identity**, not the final business operations data. Until the founder/client supplies real copy and assets:

- **Do not fabricate real-world facts as final** (street addresses, phone numbers, exact prices, nutritional claims, store opening hours, or real customer testimonials).
- Clearly label placeholder copy/data (e.g., in a dedicated data module like `src/data/site.ts` or clearly commented `TODO:` markers) so the team can swap in real menu items, locations, social handles, and official SVG logo/pattern files cleanly.
- Keep all business content (menu items, locations, FAQs, social links) separated from layout components.

---

## 5. Technical & Code Conventions

- **Design Tokens First:** Define all brand colours, font families, radii, and spacing as CSS custom properties (`:root`) matching [design.md](design.md). Never scatter raw hex codes across components.
- **Asset Structure:** Store vector marks and patterns cleanly (e.g., `public/brand/` or `src/assets/brand/`) with semantic names:
  - `yoos-wordmark.svg`
  - `yoos-script.svg`
  - `yoos-badge.svg`
  - `cane-grain-pattern.svg`
  - Prefer `currentColor` in monochrome SVGs so one SVG cleanly supports all 6 approved one-ink colourways.
- **Responsive & Accessible:**
  - Mobile-first layouts; test at `375px`, `768px`, and `1440px`.
  - Maintain WCAG AA contrast (`>= 4.5:1` for body text, `>= 3:1` for large display text).
  - Semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`), keyboard-accessible controls, meaningful `alt` text, and `prefers-reduced-motion` support.
- **Performance & SEO:**
  - Optimize images (`webp`/`avif`, explicit dimensions, `loading="lazy"` below the fold).
  - Include proper `<title>`, meta description, Open Graph tags, and the **YO/OS Badge** as favicon/app icon.

---

## 6. Verification Checklist Before Completing Work

Before finishing any UI or marketing page task, verify:

1. **Brand Compliance:** Only approved palette colours are used; the page visually reflects the ~40% Tidal / 25% Gallery / 20% Mulberry / 15% Lavender balance.
2. **Logo Integrity:** Primary Wordmark is used in the header; Script is never used as the main logo; letters remain open to the background.
3. **Pattern Restraint:** Cane Grain / Checker appears in at most one band/panel and never behind raw text.
4. **Contrast & Legibility:** No low-contrast pairs (e.g., Tidal on Gallery or Lavender on Tidal).
5. **Responsive & Build Check:** No horizontal overflow on mobile, clean build/typecheck, and interactive states (hover, focus, active) feel crisp and tactile.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
