import React from "react";

export interface BrandLogoProps {
  /** Size of the SVG emblem in pixels. Defaults to 28. */
  size?: number;
  /** Whether to show the TILE ZONE wordmark next to the emblem. Defaults to true. */
  showText?: boolean;
  className?: string;
}

/**
 * Vector SVG recreation of `/public/logo.webp` (TILE ZONE gold rosette emblem).
 */
export default function BrandLogo({
  size = 28,
  showText = true,
  className = "",
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id="tileZoneGold"
            x1="12"
            y1="10"
            x2="88"
            y2="90"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F5E3A1" />
            <stop offset="48%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#997422" />
          </linearGradient>
        </defs>

        {/* Outer 8-pointed scalloped architectural tile frame */}
        <path
          d="M50 6 L61 23 L81 19 L77 39 L94 50 L77 61 L81 81 L61 77 L50 94 L39 77 L19 81 L23 61 L6 50 L23 39 L19 19 L39 23 Z"
          stroke="url(#tileZoneGold)"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />

        {/* Inner rotated diamond lattice */}
        <path
          d="M50 18 L66 34 L82 50 L66 66 L50 82 L34 66 L18 50 L34 34 Z"
          stroke="url(#tileZoneGold)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* 4 cardinal lotus petals */}
        <path
          d="M50 22 C56 34, 56 42, 50 50 C44 42, 44 34, 50 22 Z"
          stroke="url(#tileZoneGold)"
          strokeWidth="2.2"
        />
        <path
          d="M50 78 C56 66, 56 58, 50 50 C44 58, 44 66, 50 78 Z"
          stroke="url(#tileZoneGold)"
          strokeWidth="2.2"
        />
        <path
          d="M22 50 C34 44, 42 44, 50 50 C42 56, 34 56, 22 50 Z"
          stroke="url(#tileZoneGold)"
          strokeWidth="2.2"
        />
        <path
          d="M78 50 C66 44, 58 44, 50 50 C58 56, 66 56, 78 50 Z"
          stroke="url(#tileZoneGold)"
          strokeWidth="2.2"
        />

        {/* 4 diagonal flourishes */}
        <path
          d="M28 28 C38 32, 44 38, 50 50 C38 44, 32 38, 28 28 Z"
          stroke="url(#tileZoneGold)"
          strokeWidth="2"
        />
        <path
          d="M72 28 C62 32, 56 38, 50 50 C62 44, 68 38, 72 28 Z"
          stroke="url(#tileZoneGold)"
          strokeWidth="2"
        />
        <path
          d="M28 72 C38 68, 44 62, 50 50 C38 56, 32 62, 28 72 Z"
          stroke="url(#tileZoneGold)"
          strokeWidth="2"
        />
        <path
          d="M72 72 C62 68, 56 62, 50 50 C62 56, 68 62, 72 72 Z"
          stroke="url(#tileZoneGold)"
          strokeWidth="2"
        />

        {/* Center star core */}
        <circle cx="50" cy="50" r="4.5" fill="url(#tileZoneGold)" />
      </svg>

      {showText && (
        <span className="text-[11px] font-medium tracking-[0.34em] text-[#F3E29F] uppercase">
          TILE ZONE
        </span>
      )}
    </span>
  );
}
