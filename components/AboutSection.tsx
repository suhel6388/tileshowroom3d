import React from "react";

const PILLARS = [
  {
    value: "640 m²",
    label: "Architectural Footprint",
    description:
      "Expansive single-axis floorplan uniting indoor galleries with shaded outdoor terraces.",
  },
  {
    value: "06",
    label: "Spatial Sequences",
    description:
      "Every threshold is choreographed around natural daylight, sightlines, and acoustic calm.",
  },
  {
    value: "100%",
    label: "Honest Materiality",
    description:
      "Roman travertine, brushed bronze, and smoked European oak finished without synthetic coatings.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 border-t border-white/10 bg-neutral-950 px-6 py-24 text-white sm:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex items-center gap-3">
          <span className="font-mono text-[11px] tracking-[0.25em] text-white/45">
            01
          </span>
          <span className="h-[1px] w-6 bg-white/20" />
          <span className="text-[11px] font-medium tracking-[0.28em] text-white/60 uppercase">
            About Us
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-light tracking-tight text-white/95 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              Sculpted by light, anchored in stone.
            </h2>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <p className="text-sm leading-relaxed text-neutral-300 sm:text-base sm:leading-7">
              Villa Aurelia is a study in quiet permanence. Designed by our
              architectural atelier, the residence pairs cantilevered concrete
              planes with warm travertine and expansive low-iron glazing so the
              boundary between interior sanctuary and Mediterranean landscape
              dissolves.
            </p>
            <p className="text-sm leading-relaxed text-neutral-400 sm:text-base sm:leading-7">
              Each surface, joint, and proportion is calibrated to age with
              grace—creating spaces that feel effortless in motion and deeply
              still at rest.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.label}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-7 backdrop-blur-sm transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.04]"
            >
              <div className="font-mono text-2xl font-light tracking-tight text-white sm:text-3xl">
                {pillar.value}
              </div>
              <div className="mt-3 text-xs font-medium tracking-[0.2em] text-white/75 uppercase">
                {pillar.label}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-neutral-400 sm:text-sm">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
