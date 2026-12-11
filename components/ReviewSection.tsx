"use client";

import React, { type CSSProperties } from "react";
import { Star } from "lucide-react";
import { Marquee } from "@/components/shadcn-space/animations/marquee";
import SectionReveal from "@/components/SectionReveal";

interface CustomerReview {
  id: string;
  name: string;
  role: string;
  project: string;
  quote: string;
  rating: number;
}

const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "rev-01",
    name: "Aarav Mehta",
    role: "Principal Architect",
    project: "Calacatta Bookmatch Lobby",
    quote:
      "The vein continuity across the 3-meter slabs was extraordinary. Our client signed off the moment they saw the showroom lighting.",
    rating: 5,
  },
  {
    id: "rev-02",
    name: "Elena Rostova",
    role: "Interior Director",
    project: "Roman Travertine Villa",
    quote:
      "TILE ZONE curated honed travertine batches with zero tonal drift. Every joint in our double-height living room reads as a single stone.",
    rating: 5,
  },
  {
    id: "rev-03",
    name: "Marco Bellini",
    role: "Hospitality Designer",
    project: "Boutique Spa & Hammam",
    quote:
      "Their technical team helped us pair slip-rated outdoor basalt with interior limestone without losing any visual warmth.",
    rating: 5,
  },
  {
    id: "rev-04",
    name: "Sana Kapoor",
    role: "Homeowner",
    project: "Monolithic Kitchen Island",
    quote:
      "Walking through the gallery made choosing our quartzite slab effortless. Fabrication tolerances were razor-sharp.",
    rating: 5,
  },
  {
    id: "rev-05",
    name: "Julian Vance",
    role: "Design Studio Partner",
    project: "Penthouse Gallery Floor",
    quote:
      "Rarely do you find large-format porcelain that genuinely rivals quarried marble in depth and surface tactility.",
    rating: 5,
  },
  {
    id: "rev-06",
    name: "Nadia Al-Mansoor",
    role: "Private Developer",
    project: "Courtyard Reflecting Pool",
    quote:
      "From sample boxes to crated site delivery, TILE ZONE operated with quiet precision and zero delays.",
    rating: 5,
  },
  {
    id: "rev-07",
    name: "Henrik Lindqvist",
    role: "Residential Architect",
    project: "Minimalist Bath Suite",
    quote:
      "The carved limestone basins and brushed bronze accents transformed a compact bathroom into a serene sanctuary.",
    rating: 5,
  },
  {
    id: "rev-08",
    name: "Priya Nair",
    role: "Senior Stylist",
    project: "Showroom Consultation",
    quote:
      "Thoughtful lighting, calm acoustics, and an unrivaled selection of European marble—easily the finest tile showroom in the region.",
    rating: 5,
  },
  {
    id: "rev-09",
    name: "Lorenzo Conti",
    role: "Master Stone Mason",
    project: "Cantilevered Staircase",
    quote:
      "Every slab arrived square, true, and pre-mapped for bookmatching. It saved our installation crew days on site.",
    rating: 5,
  },
  {
    id: "rev-10",
    name: "Claire Beaumont",
    role: "Creative Director",
    project: "Flagship Retail Flagstone",
    quote:
      "Their honed basalt slabs handle heavy foot traffic effortlessly while keeping that velvety matte architectural finish.",
    rating: 5,
  },
  {
    id: "rev-11",
    name: "Vikramaditya Rao",
    role: "Estate Owner",
    project: "Full Villa Surface Package",
    quote:
      "TILE ZONE supplied all six zones of our residence—entrance to garden terrace—with cohesive, timeless materiality.",
    rating: 5,
  },
  {
    id: "rev-12",
    name: "Sofia Lindstrom",
    role: "Lighting & Spatial Consultant",
    project: "Gallery Wall Cladding",
    quote:
      "The way their satin-honed Statuario catches grazing daylight is unmatched. A true partner for architectural projects.",
    rating: 5,
  },
].slice(0, 20);

const ROW_ONE = CUSTOMER_REVIEWS.slice(0, 6);
const ROW_TWO = CUSTOMER_REVIEWS.slice(6, 12);

function ReviewCard({ review }: { review: CustomerReview }) {
  return (
    <article className="flex w-80 shrink-0 flex-col justify-between rounded-2xl border border-[#D4AF37]/20 bg-white/[0.025] p-6 text-white backdrop-blur-md transition-colors duration-300 select-none hover:border-[#D4AF37]/50 hover:bg-white/[0.045] active:border-[#D4AF37]/60 sm:w-96">
      <div>
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1 text-[#D4AF37]">
            {Array.from({ length: review.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="size-3.5 fill-[#D4AF37] text-[#D4AF37]"
              />
            ))}
          </div>
          <span className="text-[10px] font-medium tracking-[0.2em] text-[#F3E29F]/70 uppercase">
            {review.project}
          </span>
        </div>

        <p className="text-xs leading-relaxed text-neutral-300 sm:text-sm">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
        <div>
          <div className="text-xs font-medium tracking-wide text-white/95">
            {review.name}
          </div>
          <div className="text-[11px] text-neutral-400">{review.role}</div>
        </div>
        <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]/75" />
      </div>
    </article>
  );
}

export default function ReviewSection() {
  return (
    <section
      id="reviews"
      aria-label="Client reviews"
      className="relative z-10 overflow-hidden border-t border-white/10 bg-neutral-950 py-24 text-white lg:py-32"
    >
      <SectionReveal className="mx-auto mb-12 w-full max-w-6xl px-6 sm:px-12 lg:px-20">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[11px] tracking-[0.25em] text-[#D4AF37]/80">
                04
              </span>
              <span className="h-[1px] w-6 bg-[#D4AF37]/40" />
              <span className="text-[11px] font-medium tracking-[0.28em] text-[#F3E29F]/80 uppercase">
                Client Impressions
              </span>
            </div>
            <h2 className="text-3xl font-light tracking-tight text-white/95 sm:text-4xl">
              Trusted by Architects &amp; Collectors
            </h2>
          </div>

          <p className="text-xs leading-relaxed text-neutral-400 sm:text-sm lg:col-span-6">
            Reflections from residential commissions, hospitality sanctuaries, and
            architectural studios. Touch or hover any card to pause.
          </p>
        </div>
      </SectionReveal>

      <div className="relative flex w-full flex-col gap-5 overflow-hidden">
        <Marquee
          reverse
          pauseOnHover
          pauseOnTouch
          repeat={3}
          style={{ "--duration": "48s", "--gap": "1.25rem" } as CSSProperties}
        >
          {ROW_ONE.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </Marquee>

        <Marquee
          reverse
          pauseOnHover
          pauseOnTouch
          repeat={3}
          style={{ "--duration": "56s", "--gap": "1.25rem" } as CSSProperties}
        >
          {ROW_TWO.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </Marquee>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-neutral-950 to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-neutral-950 to-transparent sm:w-32" />
      </div>
    </section>
  );
}
