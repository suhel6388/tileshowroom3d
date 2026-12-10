import React from "react";
import SectionReveal from "@/components/SectionReveal";

const COLLECTION_LINKS = [
  { label: "Calacatta & Statuario", href: "#designs" },
  { label: "Honed Travertine", href: "#designs" },
  { label: "Large-Format Porcelain", href: "#designs" },
  { label: "Flamed Outdoor Basalt", href: "#designs" },
];

const SHOWROOM_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Signature Designs", href: "#designs" },
  { label: "Private Viewing", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-neutral-950 px-6 pt-20 pb-12 text-white sm:px-12 lg:px-20">
      <SectionReveal className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand & Positioning */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 text-white/95">
              <svg
                width="22"
                height="22"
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
                <path
                  d="M9 20V13H15V20"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
              </svg>
              <span className="text-[11px] font-medium tracking-[0.32em] uppercase">
                Aurelia Marble
              </span>
            </div>
            <p className="mt-5 max-w-xs text-xs leading-relaxed text-neutral-400 sm:text-sm">
              Architectural marble slabs, large-format porcelain tiles, and
              bespoke natural stone surfaces curated for enduring spaces.
            </p>
          </div>

          {/* Tile & Stone Collections */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] font-medium tracking-[0.24em] text-white/50 uppercase">
              Tile &amp; Stone Collections
            </h3>
            <ul className="mt-4 space-y-3">
              {COLLECTION_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-xs text-neutral-300 transition-colors hover:text-white sm:text-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-medium tracking-[0.24em] text-white/50 uppercase">
              Showroom
            </h3>
            <ul className="mt-4 space-y-3">
              {SHOWROOM_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-xs text-neutral-300 transition-colors hover:text-white sm:text-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] font-medium tracking-[0.24em] text-white/50 uppercase">
              Visit &amp; Concierge
            </h3>
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-neutral-400 sm:text-sm">
              <p className="text-neutral-200">
                Via Aurelia Antica 42, Costa Smeralda
              </p>
              <p>concierge@aureliamarble.studio</p>
              <p>Mon – Sat, 09:30 – 18:30 CET</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-[11px] tracking-[0.16em] text-white/40 sm:flex-row sm:items-center">
          <p>© 2026 Aurelia Marble &amp; Tiles. All rights reserved.</p>
          <div className="flex items-center gap-6 uppercase">
            <a href="#contact" className="transition-colors hover:text-white/75">
              Trade Program
            </a>
            <a href="#contact" className="transition-colors hover:text-white/75">
              Sample Requests
            </a>
          </div>
        </div>
      </SectionReveal>
    </footer>
  );
}
