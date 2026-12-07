import type { SVGProps } from "react";

interface WordmarkProps extends SVGProps<SVGSVGElement> {
  /**
   * Background fill colour that stays open inside the Primary Wordmark letters.
   * Per YOOS Brand Snapshot (Page 3): "One ink only, picked for contrast.
   * The letters stay open in the background colour."
   */
  surfaceColor?: string;
}

/**
 * YOOS Primary Wordmark — Default everywhere (navbar, hero, footer).
 * Single ink via `currentColor`, with chunky 3D extrusion shadow and open letter interiors.
 * TODO: Swap SVG paths with official studio vector export (`yoos-wordmark.svg`) when supplied.
 */
export function YoosWordmark({
  surfaceColor = "var(--color-gallery)",
  className = "h-10 w-auto",
  ...props
}: WordmarkProps) {
  return (
    <svg
      viewBox="0 0 280 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="YOOS"
      className={className}
      {...props}
    >
      {/* 3D Extrusion layer in currentColor */}
      <g transform="translate(5 7)">
        <text
          x="140"
          y="70"
          textAnchor="middle"
          fontFamily="var(--font-display), 'Archivo Black', Impact, sans-serif"
          fontSize="74"
          fontWeight="900"
          letterSpacing="-3"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinejoin="round"
        >
          YOOS
        </text>
      </g>
      {/* Foreground outline in currentColor with open letter interiors in surfaceColor */}
      <text
        x="140"
        y="70"
        textAnchor="middle"
        fontFamily="var(--font-display), 'Archivo Black', Impact, sans-serif"
        fontSize="74"
        fontWeight="900"
        letterSpacing="-3"
        fill={surfaceColor}
        stroke="currentColor"
        strokeWidth="9"
        paintOrder="stroke fill"
        strokeLinejoin="round"
      >
        YOOS
      </text>
    </svg>
  );
}

/**
 * YOOS Hand Script — For playful accents, stickers, and social ONLY.
 * NEVER use as the main navbar logo (Brand Snapshot Page 5).
 * TODO: Swap with official studio vector export (`yoos-script.svg`) when supplied.
 */
export function YoosScript({
  className = "h-10 w-auto",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 220 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Yoos script accent"
      className={className}
      {...props}
    >
      {/* Sweeping hand-script Y with crossbar extending over oos */}
      <path
        d="M22 47C30 37 42 22 48 16C43 32 34 55 30 70C27 80 34 83 41 74C52 60 66 36 74 18"
        stroke="currentColor"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Crossbar sweeping across top */}
      <path
        d="M36 42C72 32 132 18 194 14"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {/* First 'o' */}
      <ellipse
        cx="94"
        cy="47"
        rx="16"
        ry="11"
        transform="rotate(-14 94 47)"
        stroke="currentColor"
        strokeWidth="7"
      />
      {/* Second 'o' */}
      <ellipse
        cx="132"
        cy="42"
        rx="16"
        ry="11"
        transform="rotate(-14 132 42)"
        stroke="currentColor"
        strokeWidth="7"
      />
      {/* 's' */}
      <path
        d="M188 30C176 28 162 32 162 38C162 44 185 41 185 49C185 56 168 60 156 57"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * YO/OS Badge — Built for small spaces: app icon, stamps, seals, footer emblem.
 * One ink via `currentColor` (Brand Snapshot Page 4).
 * TODO: Swap with official studio vector export (`yoos-badge.svg`) when supplied.
 */
export function YoosBadge({
  className = "h-12 w-12",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="YO/OS Badge"
      className={className}
      {...props}
    >
      <rect
        x="10"
        y="8"
        width="44"
        height="48"
        rx="9"
        stroke="currentColor"
        strokeWidth="3.5"
      />
      <path
        d="M16 14.5L22.5 23.5V30.5H27.5V23.5L34 14.5H28.3L25 19.6L21.7 14.5H16Z"
        fill="currentColor"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M41.5 14C36.8 14 33.5 17.5 33.5 22.5C33.5 27.5 36.8 31 41.5 31C46.2 31 49.5 27.5 49.5 22.5C49.5 17.5 46.2 14 41.5 14ZM41.5 19C39.7 19 38.6 20.4 38.6 22.5C38.6 24.6 39.7 26 41.5 26C43.3 26 44.4 24.6 44.4 22.5C44.4 20.4 43.3 19 41.5 19Z"
        fill="currentColor"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M23.5 33.5C18.8 33.5 15.5 37 15.5 42C15.5 47 18.8 50.5 23.5 50.5C28.2 50.5 31.5 47 31.5 42C31.5 37 28.2 33.5 23.5 33.5ZM23.5 38.5C21.7 38.5 20.6 39.9 20.6 42C20.6 44.1 21.7 45.5 23.5 45.5C25.3 45.5 26.4 44.1 26.4 42C26.4 39.9 25.3 38.5 23.5 38.5Z"
        fill="currentColor"
      />
      <path
        d="M47.8 38.5C47.4 35.4 44.5 33.5 40.5 33.5C36.4 33.5 33.4 35.6 33.4 38.8C33.4 41.9 35.8 43.2 39.8 43.9C42.1 44.3 43.1 44.8 43.1 45.7C43.1 46.6 42.1 47.2 40.5 47.2C38.6 47.2 37.5 46.4 37.3 45.1H32.6C32.9 48.5 35.9 50.6 40.6 50.6C45.3 50.6 48.3 48.4 48.3 45.1C48.3 41.9 45.9 40.6 41.9 39.9C39.6 39.5 38.6 39 38.6 38.1C38.6 37.3 39.5 36.8 40.8 36.8C42.3 36.8 43.2 37.4 43.4 38.5H47.8Z"
        fill="currentColor"
      />
    </svg>
  );
}
