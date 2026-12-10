import React from "react";
import Image from "next/image";

interface DesignCardItem {
  id: string;
  number: string;
  title: string;
  zone: string;
  materials: string;
  image: string;
}

const DESIGN_CARDS: DesignCardItem[] = [
  {
    id: "cantilevered-threshold",
    number: "01",
    title: "Cantilevered Threshold",
    zone: "Entrance & Facade",
    materials: "Honed Roman travertine, board-formed concrete canopy",
    image: "/frames/frame_0060.jpg",
  },
  {
    id: "double-height-pavilion",
    number: "02",
    title: "Double-Height Pavilion",
    zone: "Living Sanctuary",
    materials: "Low-iron acoustic glazing, sunken limestone hearth",
    image: "/frames/frame_0260.jpg",
  },
  {
    id: "monolithic-culinary",
    number: "03",
    title: "Monolithic Culinary",
    zone: "Kitchen & Dining",
    materials: "Carved quartzite island, concealed smoked oak joinery",
    image: "/frames/frame_0420.jpg",
  },
  {
    id: "reflecting-courtyard",
    number: "04",
    title: "Reflecting Courtyard",
    zone: "Garden & Pool",
    materials: "Basalt water terrace, mature olive & cypress flora",
    image: "/frames/frame_0860.jpg",
  },
];

export default function DesignSection() {
  return (
    <section
      id="designs"
      className="relative z-10 border-t border-white/10 bg-neutral-950 px-6 py-24 text-white sm:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[11px] tracking-[0.25em] text-white/45">
                02
              </span>
              <span className="h-[1px] w-6 bg-white/20" />
              <span className="text-[11px] font-medium tracking-[0.28em] text-white/60 uppercase">
                Signature Designs
              </span>
            </div>
            <h2 className="text-3xl font-light tracking-tight text-white/95 sm:text-4xl">
              Four Studies in Space
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-neutral-400 sm:text-sm">
            Curated architectural moments captured directly from the villa
            sequence—each defined by tactile stone, timber, and natural light.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {DESIGN_CARDS.map((card) => (
            <article
              key={card.id}
              className="group relative overflow-hidden rounded-2xl border border-white/12 bg-white/[0.02] transition-colors duration-300 hover:border-white/25"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900">
                <Image
                  src={card.image}
                  alt={`${card.title} — ${card.zone}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent" />

                <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-neutral-950/50 px-3 py-1 font-mono text-[10px] tracking-[0.22em] text-white/80 backdrop-blur-md">
                  {card.number}
                </span>
              </div>

              <div className="p-6 sm:p-7">
                <div className="text-[10px] font-medium tracking-[0.24em] text-white/55 uppercase">
                  {card.zone}
                </div>
                <h3 className="mt-2 text-lg font-medium tracking-wide text-white/95 sm:text-xl">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-400 sm:text-sm">
                  {card.materials}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
