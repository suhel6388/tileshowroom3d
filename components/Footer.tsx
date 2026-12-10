import React from "react";

const FOOTER_LINKS = [
  { label: "About", href: "#about" },
  { label: "Designs", href: "#designs" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-neutral-950 px-6 py-12 text-white sm:px-12 lg:px-20">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3 text-white/90">
          <svg
            width="20"
            height="20"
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
            Aurelia Marble
          </span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-7"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[11px] font-medium tracking-[0.22em] text-white/60 uppercase transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-[11px] tracking-[0.16em] text-white/40">
          © 2026 Aurelia Marble Showroom. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
