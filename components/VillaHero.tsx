"use client";

import React from "react";

export interface VillaHeroProps {
  /** Whether the initial preloader has finished and the hero UI should be visible. */
  isVisible: boolean;
  /** Whether the user has started scrolling, used to fade out the scroll indicator and blur the navbar. */
  hasScrolled: boolean;
  /** Optional handler to jump to a named room or section via Lenis. */
  onNavigate?: (roomId: string) => void;
}

const NAV_ITEMS = [
  { label: "Architecture", roomId: "entrance" },
  { label: "Spaces", roomId: "living-room" },
  { label: "Materials", roomId: "kitchen" },
  { label: "Garden", roomId: "garden" },
];

export default function VillaHero({
  isVisible,
  hasScrolled,
  onNavigate,
}: VillaHeroProps) {
  return (
    <header
      aria-label="Hero overlay"
      className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-700 ease-out ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Dynamic top navbar: transparent at rest, subtle frosted blur when scrolling */}
      <div
        className={`pointer-events-auto fixed inset-x-0 top-0 z-30 flex items-center justify-between px-7 py-5 transition-all duration-500 ease-out sm:px-12 sm:py-6 ${
          hasScrolled
            ? "border-b border-white/10 bg-neutral-950/45 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-black/35 to-transparent"
        }`}
      >
        {/* Top-left: Minimal architectural logo */}
        <a
          href="#"
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate("top");
            }
          }}
          className="flex items-center gap-3 text-white/95 transition-opacity hover:opacity-80"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-white"
          >
            <path
              d="M3 20V8.5L12 3L21 8.5V20"
              stroke="currentColor"
              strokeWidth="1.25"
            />
            <path d="M9 20V13H15V20" stroke="currentColor" strokeWidth="1.25" />
          </svg>
          <span className="text-[11px] font-medium tracking-[0.32em] uppercase">
            Villa Aurelia
          </span>
        </a>

        {/* Top-right: Minimal navigation bar */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate?.(item.roomId)}
              className="cursor-pointer text-[11px] font-medium tracking-[0.22em] text-white/80 uppercase transition-colors duration-200 hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Bottom-center: Small animated scroll indicator */}
      <div
        aria-hidden={hasScrolled}
        className={`absolute inset-x-0 bottom-7 flex justify-center transition-opacity duration-500 sm:bottom-9 ${
          hasScrolled ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex flex-col items-center gap-2.5 text-white/85">
          <span className="text-[10px] font-medium tracking-[0.3em] uppercase">
            Scroll
          </span>
          <div className="relative h-8 w-[1px] overflow-hidden bg-white/25">
            <span className="animate-scroll-line absolute top-0 left-0 h-3 w-full bg-white" />
          </div>
        </div>
      </div>
    </header>
  );
}
