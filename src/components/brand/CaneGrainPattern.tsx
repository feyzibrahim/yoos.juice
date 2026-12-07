import type { ReactNode } from "react";

export type CaneGrainVariant =
  | "mulberry-on-tidal"
  | "tidal-on-mulberry"
  | "mulberry-on-lavender"
  | "mulberry-on-gallery";

const VARIANT_COLORS: Record<CaneGrainVariant, { bg: string; ink: string }> = {
  "mulberry-on-tidal": { bg: "#E8F9A2", ink: "#5F0032" },
  "tidal-on-mulberry": { bg: "#5F0032", ink: "#E8F9A2" },
  "mulberry-on-lavender": { bg: "#EAA2E5", ink: "#5F0032" },
  "mulberry-on-gallery": { bg: "#EFEFEF", ink: "#5F0032" },
};

interface CaneGrainBandProps {
  variant?: CaneGrainVariant;
  className?: string;
  children?: ReactNode;
}

/**
 * YOOS Cane Grain Pattern Band (Brand Snapshot Pages 8–9).
 *
 * Guardrails (agents.md):
 * - Use at most ONE Cane Grain band or panel per page layout.
 * - Never render raw body text directly over the pattern; always wrap
 *   foreground content in a solid rounded card (e.g., Gallery #EFEFEF).
 */
export function CaneGrainBand({
  variant = "mulberry-on-tidal",
  className = "",
  children,
}: CaneGrainBandProps) {
  const { bg, ink } = VARIANT_COLORS[variant];
  const patternId = `cane-grain-${variant}`;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: bg }}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={patternId}
            width="96"
            height="128"
            patternUnits="userSpaceOnUse"
          >
            {/* Column 1: Sugarcane stalk segment */}
            <rect
              x="6"
              y="6"
              width="36"
              height="112"
              rx="6"
              fill="none"
              stroke={ink}
              strokeWidth="2.2"
            />
            <line x1="16" y1="16" x2="16" y2="108" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
            <line x1="24" y1="14" x2="24" y2="110" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
            <line x1="32" y1="18" x2="32" y2="106" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
            {/* Node ring */}
            <path d="M8 122 Q24 126 40 122" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />

            {/* Column 2: Staggered sugarcane stalk segments */}
            <rect
              x="52"
              y="-54"
              width="36"
              height="112"
              rx="6"
              fill="none"
              stroke={ink}
              strokeWidth="2.2"
            />
            <line x1="62" y1="-44" x2="62" y2="48" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
            <line x1="70" y1="-46" x2="70" y2="50" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
            <line x1="78" y1="-42" x2="78" y2="46" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
            <path d="M54 62 Q70 66 86 62" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />

            <rect
              x="52"
              y="74"
              width="36"
              height="112"
              rx="6"
              fill="none"
              stroke={ink}
              strokeWidth="2.2"
            />
            <line x1="62" y1="84" x2="62" y2="176" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
            <line x1="70" y1="82" x2="70" y2="178" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
            <line x1="78" y1="86" x2="78" y2="174" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />

            {/* Signature small diagonal cane leaf accent */}
            <path
              d="M42 66 C49 62 54 55 56 48 C48 51 43 57 42 66 Z"
              fill={ink}
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      <div className="relative z-10">{children}</div>
    </div>
  );
}
