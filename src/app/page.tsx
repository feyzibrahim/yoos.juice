import { CaneGrainBand } from "@/components/brand/CaneGrainPattern";
import {
  YoosBadge,
  YoosScript,
  YoosWordmark,
} from "@/components/brand/YoosMarks";
import { SITE_DATA } from "@/data/site";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* 1. Announcement Strip — Lavender Rose (#EAA2E5) */}
      <div className="bg-lavender text-mulberry border-b-2 border-mulberry">
        <div className="mx-auto max-w-7xl px-6 py-2.5 text-center">
          <p className="font-display text-xs tracking-[0.08em] uppercase sm:text-sm">
            {SITE_DATA.announcement}
          </p>
        </div>
      </div>

      {/* 2. Header — Tidal (#E8F9A2) with Primary Wordmark */}
      <header className="sticky top-0 z-30 bg-tidal/95 backdrop-blur-sm border-b-2 border-mulberry">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a
            href="#"
            aria-label="YOOS Home"
            className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mulberry rounded-lg"
          >
            <YoosWordmark
              surfaceColor="var(--color-tidal)"
              className="h-9 w-auto text-mulberry sm:h-11"
            />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {SITE_DATA.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-bold uppercase tracking-[0.06em] text-mulberry transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mulberry rounded"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#visit"
            className="yoos-extrude-deep inline-flex items-center justify-center rounded-full bg-mulberry px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.06em] text-tidal hover:bg-deep-mulberry focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mulberry sm:text-sm"
          >
            Find a Bar
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* 3. Hero Section — Tidal (#E8F9A2) */}
        <section className="bg-tidal border-b-2 border-mulberry">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24">
            <div className="lg:col-span-7 space-y-6">
              <p className="inline-block rounded-full border-2 border-mulberry bg-soft-tidal px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.08em] text-mulberry">
                {SITE_DATA.hero.eyebrow}
              </p>

              <h1 className="font-display text-[clamp(2.75rem,6.5vw,5.25rem)] leading-[0.94] tracking-[-0.02em] uppercase text-mulberry">
                {SITE_DATA.hero.headline}
              </h1>

              <p className="max-w-xl text-lg font-medium leading-relaxed text-mulberry/90 sm:text-xl">
                {SITE_DATA.hero.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={SITE_DATA.hero.primaryCta.href}
                  className="yoos-extrude-deep inline-flex items-center justify-center rounded-full bg-mulberry px-7 py-3.5 text-sm font-extrabold uppercase tracking-[0.06em] text-tidal hover:bg-deep-mulberry"
                >
                  {SITE_DATA.hero.primaryCta.label}
                </a>
                <a
                  href={SITE_DATA.hero.secondaryCta.href}
                  className="yoos-extrude inline-flex items-center justify-center rounded-full border-2 border-mulberry bg-soft-tidal px-7 py-3.5 text-sm font-extrabold uppercase tracking-[0.06em] text-mulberry hover:bg-mulberry hover:text-tidal"
                >
                  {SITE_DATA.hero.secondaryCta.label}
                </a>
              </div>
            </div>

            {/* Hero Brand Visual Card (Placeholder for cup photography) */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border-2 border-mulberry bg-gallery p-8 sm:p-10 yoos-extrude">
                {/* Playful Script Sticker Accent */}
                <div className="absolute -top-5 -right-3 -rotate-6 rounded-2xl border-2 border-mulberry bg-lavender px-4 py-2 text-mulberry shadow-[0_3px_0_#5F0032]">
                  <YoosScript className="h-7 w-auto" />
                </div>

                <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-mulberry/30 bg-soft-tidal px-6 py-14 text-center">
                  <YoosWordmark
                    surfaceColor="var(--color-soft-tidal)"
                    className="h-16 w-auto text-mulberry sm:h-20"
                  />
                  <p className="mt-5 font-display text-sm uppercase tracking-[0.06em] text-mulberry">
                    {SITE_DATA.hero.stickerText}
                  </p>
                  <p className="mt-2 max-w-xs text-xs font-medium text-ink-muted">
                    Hero cup photography slot — crisp daylight sugarcane juice
                    cup on Gallery surface.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between text-xs font-bold uppercase tracking-[0.06em] text-mulberry">
                  <span>Pressed Cold</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-mulberry" />
                  <span>Zero Refined Sugar</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-mulberry" />
                  <span>Served Loud</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Signature Flavors / Menu — Gallery (#EFEFEF) */}
        <section id="menu" className="bg-gallery py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-ink-muted">
                  SIGNATURE LINEUP
                </p>
                <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] tracking-[-0.015em] uppercase text-mulberry">
                  FOUR POURS. ALL FRESH.
                </h2>
              </div>
              <p className="max-w-sm text-sm font-medium text-ink-muted">
                Every cup is pressed from raw sugarcane stalks to order and
                paired with bright, real ingredients.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SITE_DATA.flavors.map((flavor) => {
                const badgeClass =
                  flavor.badgeTone === "lavender"
                    ? "bg-lavender text-mulberry"
                    : "bg-tidal text-mulberry";

                return (
                  <article
                    key={flavor.id}
                    className="yoos-extrude flex flex-col justify-between rounded-2xl border-2 border-mulberry bg-soft-tidal p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        {flavor.badge ? (
                          <span
                            className={`inline-block rounded-lg border border-mulberry px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.06em] ${badgeClass}`}
                          >
                            {flavor.badge}
                          </span>
                        ) : (
                          <span />
                        )}
                        <YoosBadge className="h-7 w-7 text-mulberry opacity-80" />
                      </div>

                      <h3 className="mt-6 font-display text-xl leading-tight uppercase text-mulberry">
                        {flavor.name}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {flavor.tagline}
                      </p>
                    </div>

                    <ul className="mt-6 flex flex-wrap gap-2 border-t border-mulberry/15 pt-4">
                      {flavor.ingredients.map((ing) => (
                        <li
                          key={ing}
                          className="rounded-full bg-gallery px-3 py-1 text-xs font-semibold text-mulberry"
                        >
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Single Cane Grain Pattern Band — Framed Solid Gallery Card (Brand Snapshot Page 8) */}
        <section id="our-cane" className="border-y-2 border-mulberry">
          <CaneGrainBand
            variant="mulberry-on-tidal"
            className="px-6 py-20 lg:py-28"
          >
            <div className="mx-auto max-w-2xl rounded-3xl border-2 border-mulberry bg-gallery p-8 text-center sm:p-12 yoos-extrude">
              <div className="flex justify-center">
                <YoosWordmark
                  surfaceColor="var(--color-gallery)"
                  className="h-12 w-auto text-mulberry sm:h-14"
                />
              </div>

              <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.08em] text-ink-muted">
                {SITE_DATA.storyBand.eyebrow}
              </p>

              <h2 className="mt-2 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.02] uppercase text-mulberry">
                {SITE_DATA.storyBand.headline}
              </h2>

              <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-ink-muted">
                {SITE_DATA.storyBand.body}
              </p>

              <div className="mt-7">
                <a
                  href={SITE_DATA.storyBand.cta.href}
                  className="yoos-extrude-deep inline-flex items-center justify-center rounded-full bg-mulberry px-7 py-3.5 text-sm font-extrabold uppercase tracking-[0.06em] text-tidal hover:bg-deep-mulberry"
                >
                  {SITE_DATA.storyBand.cta.label}
                </a>
              </div>
            </div>
          </CaneGrainBand>
        </section>

        {/* 6. Why YOOS / Craft Pillars — Tidal (#E8F9A2) + Soft Tidal Cards */}
        <section id="craft" className="bg-tidal py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-mulberry/80">
                {SITE_DATA.craft.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] uppercase text-mulberry">
                {SITE_DATA.craft.headline}
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {SITE_DATA.craft.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-3xl border-2 border-mulberry bg-soft-tidal p-8"
                >
                  <p className="font-display text-5xl leading-none text-mulberry sm:text-6xl">
                    {pillar.stat}
                  </p>
                  <h3 className="mt-5 font-display text-lg uppercase text-mulberry">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Community & Catering Callout — Lavender Rose (#EAA2E5) */}
        <section className="border-t-2 border-mulberry bg-lavender py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-mulberry">
                {SITE_DATA.social.eyebrow}
              </p>
              <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] uppercase text-mulberry">
                {SITE_DATA.social.headline}
              </h2>
              <p className="max-w-2xl text-base font-medium leading-relaxed text-mulberry/90 sm:text-lg">
                {SITE_DATA.social.body}
              </p>
            </div>

            <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
              <div className="inline-flex items-center gap-3 rounded-2xl border-2 border-mulberry bg-soft-lavender px-5 py-3">
                <YoosScript className="h-8 w-auto text-mulberry" />
                <span className="font-display text-sm uppercase text-mulberry">
                  {SITE_DATA.social.handle}
                </span>
              </div>

              <a
                href={SITE_DATA.social.ctaHref}
                className="yoos-extrude-deep inline-flex items-center justify-center rounded-full bg-mulberry px-7 py-3.5 text-sm font-extrabold uppercase tracking-[0.06em] text-tidal hover:bg-deep-mulberry"
              >
                {SITE_DATA.social.ctaLabel}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 8. Locations & Footer — Mulberry Wood (#5F0032) & Deep Mulberry (#3D0020) */}
      <footer id="visit" className="border-t-2 border-deep-mulberry bg-mulberry text-gallery">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <YoosWordmark
                surfaceColor="var(--color-mulberry)"
                className="h-12 w-auto text-gallery sm:h-14"
              />
              <p className="max-w-sm text-sm leading-relaxed text-gallery/85">
                Fresh-pressed raw sugarcane juice. Bright, cold, and poured to
                order.
              </p>

              <form
                action="#"
                className="flex flex-col gap-3 sm:flex-row sm:max-w-md"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder={SITE_DATA.visit.newsletterPlaceholder}
                  className="flex-1 rounded-full border-2 border-gallery/30 bg-deep-mulberry px-5 py-3 text-sm text-gallery placeholder:text-gallery/60 focus:border-tidal focus:outline-none"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-tidal px-6 py-3 text-xs font-extrabold uppercase tracking-[0.06em] text-mulberry transition-colors hover:bg-soft-tidal"
                >
                  {SITE_DATA.visit.newsletterCta}
                </button>
              </form>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-tidal">
                {SITE_DATA.visit.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl uppercase text-gallery">
                {SITE_DATA.visit.headline}
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {SITE_DATA.visit.locations.map((loc) => (
                  <div
                    key={loc.name}
                    className="rounded-2xl border border-gallery/20 bg-deep-mulberry p-6"
                  >
                    <span className="inline-block rounded-md bg-tidal px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.06em] text-mulberry">
                      {loc.status}
                    </span>
                    <h3 className="mt-4 font-display text-lg uppercase text-gallery">
                      {loc.name}
                    </h3>
                    <p className="mt-1 text-sm text-gallery/80">
                      {loc.neighborhood}
                    </p>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.05em] text-tidal">
                      {loc.hours}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gallery/15 bg-deep-mulberry">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row">
            <div className="flex items-center gap-3">
              <YoosBadge className="h-8 w-8 text-gallery" />
              <p className="text-xs font-medium text-gallery/75">
                {SITE_DATA.visit.copyright}
              </p>
            </div>

            <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-[0.06em] text-gallery/80">
              {SITE_DATA.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-tidal"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
