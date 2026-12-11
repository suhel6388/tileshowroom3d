import React from "react";
import SectionReveal from "@/components/SectionReveal";

const PILLARS = [
  {
    value: "640 m²",
    label: "Showroom Gallery",
    description:
      "Expansive single-axis floorplan uniting full-height marble slab displays with curated living vignettes.",
  },
  {
    value: "06",
    label: "Spatial Sequences",
    description:
      "Every threshold is choreographed around natural daylight, vein continuity, and architectural proportion.",
  },
  {
    value: "100%",
    label: "Natural Stone & Porcelain",
    description:
      "Roman travertine, Calacatta slabs, and architectural porcelain finished with uncompromising precision.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 border-t border-white/10 bg-neutral-950 px-6 py-24 text-white sm:px-12 lg:px-20 lg:py-32"
    >
      {/* Soft top gradient bridge from the pinned 3D showroom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-24 bg-gradient-to-b from-transparent to-neutral-950"
      />

      <SectionReveal className="mx-auto w-full max-w-6xl">
        <div className="mb-10 flex items-center gap-3">
          <span className="font-mono text-[11px] tracking-[0.25em] text-[#D4AF37]/80">
            01
          </span>
          <span className="h-[1px] w-6 bg-[#D4AF37]/40" />
          <span className="text-[11px] font-medium tracking-[0.28em] text-[#F3E29F]/80 uppercase">
            About Us
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-light tracking-tight text-white/95 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              Sculpted by light, anchored in stone.
            </h2>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-6">
            <p className="text-sm leading-relaxed text-neutral-300 sm:text-base sm:leading-7">
              Aurelia Marble is a study in quiet permanence. Curated inside an
              architectural gallery, our showroom pairs bookmatched natural
              slabs with honed travertine and precision porcelain so designers
              and homeowners can experience scale and texture firsthand.
            </p>
            <p className="text-sm leading-relaxed text-neutral-400 sm:text-base sm:leading-7">
              Each slab, joint, and finish is selected to age with grace—creating
              surfaces that feel effortless in motion and deeply still at rest.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.label}
              className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-7 backdrop-blur-sm transition-colors duration-300 hover:border-[#D4AF37]/35 hover:bg-white/[0.04]"
            >
              <div>
                <div className="font-mono text-2xl font-light tracking-tight text-white sm:text-3xl">
                  {pillar.value}
                </div>
                <div className="mt-3 text-xs font-medium tracking-[0.2em] text-white/75 uppercase">
                  {pillar.label}
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-neutral-400 sm:text-sm">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}
