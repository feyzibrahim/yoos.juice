# YOOS — Marketing Website Design System (`design.md`)

> **Source of Truth:** Derived from [YOOS Brand Snapshot.pdf](docs/YOOS%20Brand%20Snapshot.pdf).
> All colours, logo rules, layout ratios, and pattern constraints below reflect the official brand snapshot and must be followed strictly across the marketing website.

---

## 1. Brand Overview & Visual Direction

**YOOS** is a bold, modern sugarcane juice and craft beverage brand. Its identity pairs crisp editorial structure with playful, retro-pop energy: chunky 3D-extruded lettering, expressive hand-drawn script accents, high-contrast single-ink marks, and a custom sugarcane-stalk (**Cane Grain**) pattern.

### Design Principles
1. **High-Contrast Color Blocking:** Lean on clean, confident blocks of **Tidal**, **Gallery**, **Mulberry Wood**, and **Lavender Rose** rather than gradients or soft shadows.
2. **One-Ink Clarity:** Logos and patterns use a single ink colour picked for maximum contrast against their background.
3. **Playful Precision:** Generous rounded corners, crisp spacing, and chunky display type create an approachable, tactile packaging feel on the web.
4. **Restrained Texture:** Patterns (*Cane Grain* and *Checker*) are high-impact accents—never busy wallpapers behind body copy.

---

## 2. Colour System

### Brand Palette Tokens

| Token Name | Role | HEX | RGB | HSL |
| :--- | :--- | :--- | :--- | :--- |
| **Tidal** *(Primary)* | Signature brand surface, hero energy, primary highlights | `#E8F9A2` | `232, 249, 162` | `72, 87%, 81%` |
| **Mulberry Wood** | Primary ink, headlines, dark signage sections, high-contrast CTAs | `#5F0032` | `95, 0, 50` | `328, 100%, 19%` |
| **Lavender Rose** | Secondary playful accent, promo strips, social & campaign blocks | `#EAA2E5` | `234, 162, 229` | `304, 66%, 78%` |
| **Gallery** | Clean neutral surface, cards, menus, breathing room | `#EFEFEF` | `239, 239, 239` | `0, 0%, 94%` |
| **Deep Mulberry** | Hover states, deep footer/dark-band anchors, shadows/borders on dark | `#3D0020` | `61, 0, 32` | `329, 100%, 12%` |
| **Soft Tidal** | Subtle tinted cards, callout fills, hover surfaces on light | `#F4FCD6` | `244, 252, 214` | `73, 82%, 91%` |
| **Soft Lavender** | Subtle badges, soft promo cards, secondary tint fills | `#F6D3F3` | `246, 211, 243` | `305, 66%, 90%` |
| **Pure White** | Print/high-contrast fallback, photo overlays | `#FFFFFF` | `255, 255, 255` | `0, 0%, 100%` |
| **Pure Black** | Dark photography overlays, one-colour utility contexts | `#000000` | `0, 0, 0` | `0, 0%, 0%` |

### CSS Custom Properties

```css
:root {
  /* Core Brand Palette */
  --color-tidal: #E8F9A2;
  --color-mulberry: #5F0032;
  --color-lavender: #EAA2E5;
  --color-gallery: #EFEFEF;

  /* Tonal Extensions */
  --color-deep-mulberry: #3D0020;
  --color-soft-tidal: #F4FCD6;
  --color-soft-lavender: #F6D3F3;

  /* Utility Neutrals */
  --color-white: #FFFFFF;
  --color-black: #000000;

  /* Semantic Mappings */
  --bg-primary: var(--color-tidal);
  --bg-neutral: var(--color-gallery);
  --bg-dark: var(--color-mulberry);
  --bg-accent: var(--color-lavender);

  --text-primary: var(--color-mulberry);
  --text-secondary: #5B3348; /* Muted mulberry-slate for captions/meta on light */
  --text-on-dark: var(--color-gallery);
  --text-on-dark-accent: var(--color-tidal);

  --border-subtle: rgba(95, 0, 50, 0.14);
  --border-strong: var(--color-mulberry);
}
```

### Layout Colour Balance (40 / 25 / 20 / 15 Rule)

Across a full marketing page or campaign layout, maintain the brand's visual distribution:

| Colour | Target Share | Primary Web Application |
| :--- | :---: | :--- |
| **Tidal** (`#E8F9A2` / `#F4FCD6`) | **40%** | Hero section, primary feature bands, product highlights, signature buttons |
| **Gallery** (`#EFEFEF`) | **25%** | Clean content cards, menu/flavor grids, FAQ/story blocks, generous whitespace |
| **Mulberry** (`#5F0032` / `#3D0020`) | **20%** | All primary typography, dark statement band, primary CTA buttons, footer |
| **Lavender** (`#EAA2E5` / `#F6D3F3`) | **15%** | Announcement bar, social/community callouts, seasonal flavor highlights, stickers |

### Approved Contrast Pairings (WCAG AA+)
- **Mulberry Wood (`#5F0032`)** on **Tidal (`#E8F9A2`)**, **Gallery (`#EFEFEF`)**, **Lavender Rose (`#EAA2E5`)**, **Soft Tidal (`#F4FCD6`)**, **Soft Lavender (`#F6D3F3`)**, or **White (`#FFFFFF`)**.
- **Gallery (`#EFEFEF`)** or **Tidal (`#E8F9A2`)** on **Mulberry Wood (`#5F0032`)** or **Deep Mulberry (`#3D0020`)**.
- **Never** set Lavender Rose (`#EAA2E5`) text on Tidal (`#E8F9A2`) or Gallery (`#EFEFEF`), and never set Tidal text on Gallery or White.

---

## 3. Logo Family & Usage Rules

Three distinct marks exist. Always pick the right mark for the space:

| Mark | Description | Approved Web Usage | Strict Restrictions |
| :--- | :--- | :--- | :--- |
| **Primary Wordmark** (`YOOS`) | Chunky, rounded uppercase display wordmark with 3D block extrusion. Letters stay open in the background colour. | **Default everywhere**: site header/navbar, hero lockups, main footer brand mark, OG images. | Never fill the interior of the letters with a second ink colour; keep them open to the background. |
| **Script** (`Yoos`) | Expressive hand-drawn brush script with sweeping crossbar on the `Y`. | Stickers, floating editorial accents, social section callouts, merchandise/packaging previews. | **Never use as the main navbar logo** or primary brand lockup. |
| **YO/OS Badge** | Stacked `YO / OS` inside a rounded rectangular frame. | Favicon, Apple touch icon, compact mobile/sticky footer stamp, seal badges, social avatars, loading/stamp details. | Use for small or square spaces; do not stretch or distort the frame. |

### Approved Logo Colourways (One Ink Only)
1. **Mulberry on Gallery** (`#5F0032` on `#EFEFEF`) — Light sections, header, menu cards.
2. **Gallery on Mulberry** (`#EFEFEF` on `#5F0032`) — Dark hero/footer bands, app icon.
3. **Mulberry on Lavender** (`#5F0032` on `#EAA2E5`) — Lavender promo bands and social cards.
4. **Mulberry on Tidal** (`#5F0032` on `#E8F9A2`) — Tidal hero, stickers, highlights.
5. **Black on White** (`#000000` on `#FFFFFF`) — Print stylesheets, monochrome contexts.
6. **White on Black** (`#FFFFFF` on `#000000`) — Over dark photography or night-mode signage overlays.

---

## 4. Brand Patterns & Graphic Accents

### Cane Grain Pattern
A vertical, slightly staggered line-art illustration of segmented sugarcane stalks with fine vertical grain lines, node rings, and occasional solid-filled diagonal cane leaves.

**Four Approved Pattern Colourways:**
1. **Mulberry on Tidal** (`#5F0032` strokes/leaves on `#E8F9A2`)
2. **Tidal on Mulberry** (`#E8F9A2` strokes/leaves on `#5F0032`)
3. **Mulberry on Lavender** (`#5F0032` strokes/leaves on `#EAA2E5`)
4. **Mulberry on Gallery** (`#5F0032` strokes/leaves on `#EFEFEF`)

### Checker Pattern
A bold two-tone geometric checker accent paired from the brand palette (e.g., Mulberry + Tidal, Mulberry + Lavender, or Tidal + Gallery).

### Pattern Placement Rules (Mandatory)
- **One band or one panel per layout:** Use Cane Grain or Checker sparingly as a single visual break, decorative panel, or divider band per page/viewport.
- **Never full-screen behind text:** Never place readable body copy or navigation links directly on top of Cane Grain or Checker.
- **Card Framing Rule:** Whenever placing a logo, headline, or CTA over a Cane Grain panel, always sit it inside a solid, rounded-corner surface card (e.g., Gallery `#EFEFEF` or Mulberry `#5F0032` with generous padding), matching Page 8 of the Brand Snapshot.

---

## 5. Typography System

The Brand Snapshot pairs an ultra-heavy, wide, punchy uppercase display face with a clean, legible modern geometric/grotesque sans-serif.

### Recommended Web Font Stack
*(Replace with official licensed brand font files if supplied by the studio; bind via CSS custom properties for one-line swaps.)*

- **Display / Headings (`--font-display`):** `'Archivo Black', 'Syne', 'Impact', sans-serif` *(ultra-heavy, blocky, high-impact uppercase)*
- **Body / UI (`--font-sans`):** `'Plus Jakarta Sans', 'DM Sans', system-ui, -apple-system, sans-serif` *(clean, friendly modern grotesque)*

### Type Scale & Hierarchy

| Role | Font | Weight | Case | Size (Fluid) | Line Height | Tracking |
| :--- | :--- | :---: | :--- | :--- | :---: | :---: |
| **Hero Display (H1)** | `--font-display` | 900 / 400* | UPPERCASE | `clamp(2.75rem, 6.5vw, 5.5rem)` | `0.95` | `-0.02em` |
| **Section Heading (H2)** | `--font-display` | 900 / 400* | UPPERCASE | `clamp(2rem, 4vw, 3.25rem)` | `1.02` | `-0.015em` |
| **Card / Subhead (H3)** | `--font-display` | 900 / 400* | UPPERCASE | `clamp(1.25rem, 2vw, 1.625rem)` | `1.1` | `-0.01em` |
| **Lead / Intro Copy** | `--font-sans` | 600–700 | Sentence | `clamp(1.125rem, 1.5vw, 1.375rem)` | `1.45` | `-0.005em` |
| **Body Copy** | `--font-sans` | 400–500 | Sentence | `1rem` (`16px`) | `1.6` | `0` |
| **Eyebrow / Label / Tag** | `--font-display` or `--font-sans` | 700–800 | UPPERCASE | `0.75rem`–`0.875rem` | `1.2` | `0.06em` |
| **Caption / Meta** | `--font-sans` | 400–500 | Sentence | `0.875rem` (`14px`) | `1.45` | `0` |

*\*Note: `Archivo Black` is a single-weight `400` face that renders visually at `900` weight.*

---

## 6. Layout, Spacing & Shape Language

- **Max Content Width:** `1280px` (`80rem`), with `24px`–`48px` horizontal page gutters.
- **Section Rhythm:** Distinct full-bleed or inset rounded color-blocked bands separated by clean `64px`–`112px` vertical padding.
- **Border Radius:**
  - Large panels & feature cards: `24px` (`1.5rem`)
  - Standard cards & color swatches: `16px` (`1rem`)
  - Buttons & pills: `9999px` (full pill) or `12px` (`0.75rem`)
  - Badges & tags: `8px` (`0.5rem`)
- **Borders & Elevation:**
  - Prefer crisp flat colour-blocking and `1.5px`–`2px` solid Mulberry borders over blurred drop shadows.
  - Optional **Brand Extrusion Shadow** (echoing the Primary Wordmark's 3D shadow) for hero CTAs or playful sticker cards: `box-shadow: 0 4px 0 #5F0032;` (or `3px 4px 0 #3D0020`), pressing down smoothly on `:active`.

---

## 7. Core UI Components

### Navigation Bar
- Sticky or clean top bar on **Gallery (`#EFEFEF`)** or **Tidal (`#E8F9A2`)** with Mulberry (`#5F0032`) ink.
- Left: **Primary Wordmark** (`YOOS`).
- Center/Right: 3–5 concise links (`Menu`, `Our Cane`, `Locations`, `Catering`), plus one high-contrast pill CTA (`Find a Bar` or `Order Now` in Mulberry Wood with Tidal or Gallery text).

### Buttons
- **Primary Button:** Background `#5F0032`, text `#E8F9A2` (or `#EFEFEF`), rounded pill, bold uppercase or crisp sentence case. Hover shifts to `#3D0020` with subtle tactile lift (`translateY(-2px)`).
- **Secondary Button:** Background `#E8F9A2` or `#EFEFEF`, `2px solid #5F0032`, text `#5F0032`. Hover fills with `#5F0032` and swaps text to `#E8F9A2`.
- **On-Dark Button:** Background `#E8F9A2`, text `#5F0032`. Hover shifts to `#F4FCD6`.

### Menu / Flavor Cards
- Clean **Gallery (`#EFEFEF`)** or **Soft Tidal (`#F4FCD6`)** rounded cards (`20px` radius) with high-res cup/ingredient photography, bold uppercase flavor title in Mulberry, short punchy tasting notes, and optional **Lavender (`#EAA2E5`)** or **Tidal (`#E8F9A2`)** badge tags (`Best Seller`, `Fresh Pressed`, `Seasonal`).

### Sticker & Script Accents
- Use the **Script (`Yoos`)** mark and **YO/OS Badge** as tilted (`-4deg` to `6deg`) sticker accents on hero imagery, flavor spotlights, or social galleries—never obscuring critical copy.

### Footer
- Full-bleed **Mulberry Wood (`#5F0032`)** or **Deep Mulberry (`#3D0020`)** surface.
- Large **Gallery on Mulberry** Primary Wordmark, concise navigation, store/contact info, and a small **YO/OS Badge** seal.

---

## 8. Marketing Website Sitemap & Colour Balance Blueprint

A recommended landing page structure that naturally achieves the **40% Tidal / 25% Gallery / 20% Mulberry / 15% Lavender** balance:

1. **Announcement Strip (Optional — Lavender Rose `#EAA2E5`):** Short seasonal/location highlight in Mulberry ink.
2. **Header + Hero Section (Tidal `#E8F9A2`):** Bold uppercase headline, fresh sugarcane juice photography/visual, primary Mulberry CTA, playful `Yoos` script sticker accent.
3. **Signature Flavors / Menu Showcase (Gallery `#EFEFEF`):** Clean card grid of core juices with crisp tasting notes and ingredient tags.
4. **Cane Grain Story Band (Cane Grain Pattern — Mulberry on Tidal or Tidal on Mulberry):** Single accent band featuring a solid **Gallery (`#EFEFEF`)** rounded card in the center explaining cold-pressed/fresh-pressed sugarcane craft. *(Satisfies the "one band per layout" and "solid card framing" rules.)*
5. **Why YOOS / Craft & Ingredients (Tidal `#E8F9A2` + Soft Tidal `#F4FCD6` cards):** 3-column bold stat/benefit blocks (e.g., 100% raw cane, pressed to order, zero refined sugar).
6. **Social / Community & Catering Callout (Lavender Rose `#EAA2E5`):** Playful UGC/Instagram strip, merch/sticker teaser, or events/catering banner.
7. **Locations / Visit Us + Footer (Mulberry Wood `#5F0032` / Deep Mulberry `#3D0020`):** Bold dark signage aesthetic, store hours/locations, newsletter signup, and Primary Wordmark + YO/OS Badge seal.

---

## 9. Photography, Illustration & Motion

- **Photography:** Bright, crisp, natural daylight; vibrant fresh sugarcane stalks, condensation on clear cups with Mulberry YOOS branding, overhead tabletop shots on clean neutral/Gallery surfaces. Avoid dark moody/desaturated filters that clash with Tidal and Lavender.
- **Motion:** Snappy, tactile, and joyful (`cubic-bezier(0.22, 1, 0.36, 1)`, `180ms`–`320ms`). Subtle sticker hover tilts, crisp button press states, smooth reveal on scroll. Always respect `@media (prefers-reduced-motion: reduce)`.
