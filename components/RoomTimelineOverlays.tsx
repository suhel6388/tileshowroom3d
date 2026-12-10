"use client";

import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import gsap from "gsap";

export interface RoomOverlayItem {
  id: string;
  number: string;
  name: string;
  detail: string;
  startFrame: number;
  endFrame: number;
  position: "left" | "right";
}

export const ROOM_TIMELINE: RoomOverlayItem[] = [
  {
    id: "entrance",
    number: "01",
    name: "Entrance",
    detail: "Travertine threshold & cantilevered canopy",
    startFrame: 35,
    endFrame: 170,
    position: "left",
  },
  {
    id: "living-room",
    number: "02",
    name: "Living Room",
    detail: "Double-height glazing & sunken hearth",
    startFrame: 185,
    endFrame: 330,
    position: "right",
  },
  {
    id: "kitchen",
    number: "03",
    name: "Kitchen",
    detail: "Monolithic stone island & concealed oak joinery",
    startFrame: 345,
    endFrame: 485,
    position: "left",
  },
  {
    id: "bedroom",
    number: "04",
    name: "Bedroom",
    detail: "Corner horizon framing & warm timber soffits",
    startFrame: 500,
    endFrame: 640,
    position: "right",
  },
  {
    id: "bathroom",
    number: "05",
    name: "Bathroom",
    detail: "Carved limestone basin & diffused skylight",
    startFrame: 655,
    endFrame: 785,
    position: "left",
  },
  {
    id: "garden",
    number: "06",
    name: "Garden",
    detail: "Reflecting pool & Mediterranean courtyard",
    startFrame: 800,
    endFrame: 925,
    position: "right",
  },
];

export interface RoomTimelineOverlaysHandle {
  /** Updates the GSAP timeline progress (0 to 1) in sync with ScrollTrigger. */
  setProgress: (progress: number) => void;
}

export interface RoomTimelineOverlaysProps {
  totalFrames: number;
}

const RoomTimelineOverlays = forwardRef<
  RoomTimelineOverlaysHandle,
  RoomTimelineOverlaysProps
>(function RoomTimelineOverlays({ totalFrames }, ref) {
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const maxFrame = Math.max(1, totalFrames - 1);
    const tl = gsap.timeline({ paused: true });

    // Ensure the timeline spans the full normalized 0..1 scroll progress.
    tl.set({}, {}, 1);

    ROOM_TIMELINE.forEach((room, index) => {
      const el = cardRefs.current[index];
      if (!el) return;

      const start = Math.max(0, Math.min(1, room.startFrame / maxFrame));
      const end = Math.max(start + 0.01, Math.min(1, room.endFrame / maxFrame));
      const span = end - start;
      const fadeDuration = span * 0.22;

      gsap.set(el, {
        opacity: 0,
        y: 20,
        filter: "blur(8px)",
      });

      tl.fromTo(
        el,
        { opacity: 0, y: 20, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: fadeDuration,
          ease: "power3.out",
        },
        start
      ).to(
        el,
        {
          opacity: 0,
          y: -16,
          filter: "blur(6px)",
          duration: fadeDuration,
          ease: "power2.in",
        },
        end - fadeDuration
      );
    });

    tl.progress(0);
    timelineRef.current = tl;

    return () => {
      tl.kill();
      timelineRef.current = null;
    };
  }, [totalFrames]);

  // Subtle mouse parallax on the overlay container for fine-pointer devices.
  useEffect(() => {
    const wrapper = parallaxRef.current;
    if (!wrapper || !window.matchMedia("(pointer: fine)").matches) return;

    const moveX = gsap.quickTo(wrapper, "x", {
      duration: 0.65,
      ease: "power3.out",
    });
    const moveY = gsap.quickTo(wrapper, "y", {
      duration: 0.65,
      ease: "power3.out",
    });

    const handleMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      moveX(nx * -18);
      moveY(ny * -12);
    };

    const handleMouseLeave = () => {
      moveX(0);
      moveY(0);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      gsap.killTweensOf(wrapper);
    };
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      setProgress: (progress: number) => {
        const clamped = Math.max(0, Math.min(1, progress));
        timelineRef.current?.progress(clamped);
      },
    }),
    []
  );

  return (
    <div
      aria-label="Room timeline"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      <div ref={parallaxRef} className="relative h-full w-full will-change-transform">
        {ROOM_TIMELINE.map((room, index) => {
          const positionClasses =
            room.position === "left"
              ? "left-6 bottom-8 sm:left-12 sm:bottom-12"
              : "right-6 bottom-8 sm:right-12 sm:bottom-12";

          return (
            <div
              key={room.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              style={{ opacity: 0 }}
              className={`absolute ${positionClasses} w-64 rounded-2xl border border-white/15 bg-neutral-950/35 px-5 py-4 text-white backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.28)] sm:w-72`}
            >
              <div className="mb-1.5 flex items-center gap-2.5">
                <span className="font-mono text-[10px] tracking-[0.25em] text-white/55">
                  {room.number}
                </span>
                <span className="h-[1px] w-4 bg-white/25" />
                <span className="text-[10px] tracking-[0.22em] text-white/55 uppercase">
                  Space
                </span>
              </div>
              <h2 className="text-base font-medium tracking-wide text-white/95">
                {room.name}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-white/70">
                {room.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
});

export default RoomTimelineOverlays;
