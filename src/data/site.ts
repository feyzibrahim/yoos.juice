// TODO: Replace placeholder business data (menu items, locations, hours, social handles)
// with confirmed client/founder copy before production launch.

export interface NavItem {
  label: string;
  href: string;
}

export interface FlavorItem {
  id: string;
  name: string;
  tagline: string;
  ingredients: string[];
  badge?: string;
  badgeTone?: "lavender" | "tidal" | "mulberry";
}

export interface CraftPillar {
  stat: string;
  title: string;
  description: string;
}

export interface LocationItem {
  name: string;
  neighborhood: string;
  status: string;
  hours: string;
}

export const SITE_DATA = {
  brandName: "YOOS",
  announcement: "FRESH-PRESSED SUGARCANE JUICE — LAUNCHING SOON", // TODO: Update with real seasonal drop or store opening
  nav: [
    { label: "Menu", href: "#menu" },
    { label: "Our Cane", href: "#our-cane" },
    { label: "Craft", href: "#craft" },
    { label: "Visit", href: "#visit" },
  ] satisfies NavItem[],
  hero: {
    eyebrow: "RAW SUGARCANE · PRESSED TO ORDER",
    headline: "CRISP CANE. ZERO SHORTCUTS.",
    subheadline:
      "Cold-pressed raw sugarcane juice paired with bright citrus, fresh ginger, and botanicals. Never pasteurized, never watered down.",
    primaryCta: { label: "Explore the Menu", href: "#menu" },
    secondaryCta: { label: "Find a Bar", href: "#visit" },
    stickerText: "100% RAW CANE",
  },
  // TODO: Replace with official YOOS menu & tasting notes
  flavors: [
    {
      id: "classic-cane",
      name: "PURE CANE",
      tagline: "Straight from the stalk. Crisp, grassy, naturally sweet over crushed ice.",
      ingredients: ["Raw Sugarcane", "Crushed Ice"],
      badge: "Signature",
      badgeTone: "tidal",
    },
    {
      id: "lime-ginger",
      name: "LIME & GINGER",
      tagline: "Bright key lime and spicy fresh-pressed ginger root cutting through sweet cane.",
      ingredients: ["Raw Sugarcane", "Key Lime", "Fresh Ginger"],
      badge: "Best Seller",
      badgeTone: "lavender",
    },
    {
      id: "mint-yuzu",
      name: "MINT & YUZU",
      tagline: "Garden mint leaves bruised with aromatic yuzu citrus for a hyper-fresh finish.",
      ingredients: ["Raw Sugarcane", "Yuzu", "Fresh Mint"],
      badge: "Fresh Pressed",
      badgeTone: "tidal",
    },
    {
      id: "hibiscus-berry",
      name: "MULBERRY HIBISCUS",
      tagline: "Steeped tart hibiscus petals and dark berry notes swirled into chilled cane.",
      ingredients: ["Raw Sugarcane", "Hibiscus", "Mulberry"],
      badge: "Seasonal",
      badgeTone: "lavender",
    },
  ] satisfies FlavorItem[],
  storyBand: {
    eyebrow: "THE CANE GRAIN",
    headline: "PRESSED COLD. SERVED LOUD.",
    body: "Every cup starts with whole, hand-cleaned sugarcane stalks run through a chilled stainless press on the spot. One pass, pure juice, bright natural colour.",
    cta: { label: "See How We Press", href: "#craft" },
  },
  craft: {
    eyebrow: "WHY YOOS",
    headline: "REAL INGREDIENTS. NOTHING EXTRA.",
    pillars: [
      {
        stat: "100%",
        title: "RAW SUGARCANE",
        description:
          "Pressed fresh from whole stalks to order—never from concentrate, syrup, or powder.",
      },
      {
        stat: "0G",
        title: "REFINED SUGAR",
        description:
          "All sweetness comes naturally from raw cane juice balanced with bright citrus and herbs.",
      },
      {
        stat: "30S",
        title: "STALK TO CUP",
        description:
          "Cleaned, chilled, and pressed right in front of you so every sip tastes crisp and alive.",
      },
    ] satisfies CraftPillar[],
  },
  social: {
    eyebrow: "CATERING & COMMUNITY",
    headline: "BRING THE JUICE BAR TO YOUR CREW.",
    body: "Pop-ups, studio mornings, block parties, and private events. We roll up with chilled packs, fresh cups, and custom YOOS sticker drops.",
    ctaLabel: "Inquire About Catering",
    ctaHref: "#visit",
    handle: "@yoosjuice", // TODO: Replace with verified Instagram/TikTok handle
  },
  // TODO: Replace with confirmed store addresses & opening hours
  visit: {
    eyebrow: "FIND A BAR",
    headline: "PULL UP FOR A POUR.",
    locations: [
      {
        name: "FLAGSHIP JUICE BAR",
        neighborhood: "Location TBA — Coming Soon",
        status: "Opening Soon",
        hours: "Hours TBA",
      },
      {
        name: "WEEKEND POP-UP CART",
        neighborhood: "Local Markets & Events",
        status: "Follow @yoosjuice",
        hours: "Sat – Sun · Schedule on Social",
      },
    ] satisfies LocationItem[],
    newsletterPlaceholder: "Enter your email for launch drops",
    newsletterCta: "Join the List",
    copyright: `© ${new Date().getFullYear()} YOOS. All rights reserved.`,
  },
};
