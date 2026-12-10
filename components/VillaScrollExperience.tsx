"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import VillaCanvas, { type VillaCanvasHandle } from "@/components/VillaCanvas";
import VillaHero from "@/components/VillaHero";
import RoomTimelineOverlays, {
  ROOM_TIMELINE,
  type RoomOverlayItem,
  type RoomTimelineOverlaysHandle,
} from "@/components/RoomTimelineOverlays";
import FloatingProgressNav from "@/components/FloatingProgressNav";
import CustomCursor from "@/components/CustomCursor";
import { useLenis } from "@/hooks/useLenis";

const TOTAL_FRAMES = 941;
const INITIAL_PRELOAD_COUNT = 150;

const FILM_GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`;

function getRoomForFrame(frame: number): string | null {
  const match = ROOM_TIMELINE.find(
    (room) => frame >= room.startFrame && frame <= room.endFrame
  );
  return match ? match.id : null;
}

export default function VillaScrollExperience() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<VillaCanvasHandle | null>(null);
  const overlaysRef = useRef<RoomTimelineOverlaysHandle | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const lastRenderedFrameRef = useRef<number>(0);
  const pendingFrameRef = useRef<number | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const activeRoomRef = useRef<string | null>(null);
  const hasScrolledRef = useRef<boolean>(false);

  const [isInitialLoaded, setIsInitialLoaded] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);

  // Sync Lenis smooth scroll with GSAP ticker; unlock scrolling once initial frames load.
  const lenisRef = useLenis({ enabled: isInitialLoaded });

  const handleInitialLoadComplete = useCallback(() => {
    setIsInitialLoaded(true);
  }, []);

  const scrollToRoom = useCallback(
    (room: RoomOverlayItem) => {
      const lenis = lenisRef.current;
      const trigger = triggerRef.current;
      if (!lenis || !trigger) return;

      // Target ~35% into the room's range so its overlay card is fully revealed.
      const targetFrame =
        room.startFrame + (room.endFrame - room.startFrame) * 0.35;
      const targetProgress = targetFrame / (TOTAL_FRAMES - 1);
      const targetY =
        trigger.start + targetProgress * (trigger.end - trigger.start);

      lenis.scrollTo(targetY, { duration: 1.4 });
    },
    [lenisRef]
  );

  const handleNavigate = useCallback(
    (targetId: string) => {
      const lenis = lenisRef.current;
      if (!lenis) return;

      if (targetId === "top") {
        lenis.scrollTo(0, { duration: 1.2 });
        return;
      }

      if (targetId.startsWith("#")) {
        lenis.scrollTo(targetId, { duration: 1.3 });
        return;
      }

      const room = ROOM_TIMELINE.find((item) => item.id === targetId);
      if (room) {
        scrollToRoom(room);
      }
    },
    [lenisRef, scrollToRoom]
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const scheduleFrameRender = (frame: number) => {
      if (frame === lastRenderedFrameRef.current) return;

      lastRenderedFrameRef.current = frame;
      pendingFrameRef.current = frame;

      // Render via rAF only in response to a scroll update, never to advance frames.
      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(() => {
          rafIdRef.current = null;
          if (pendingFrameRef.current !== null) {
            canvasRef.current?.renderFrame(pendingFrameRef.current);
          }
        });
      }
    };

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "+=600%",
      pin: true,
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const scrolled = self.progress > 0.005;
        if (scrolled !== hasScrolledRef.current) {
          hasScrolledRef.current = scrolled;
          setHasScrolled(scrolled);
        }

        overlaysRef.current?.setProgress(self.progress);

        const nextFrame = Math.min(
          TOTAL_FRAMES - 1,
          Math.max(0, Math.floor(self.progress * (TOTAL_FRAMES - 1)))
        );

        const nextRoomId = getRoomForFrame(nextFrame);
        if (nextRoomId !== activeRoomRef.current) {
          activeRoomRef.current = nextRoomId;
          setActiveRoomId(nextRoomId);
        }

        scheduleFrameRender(nextFrame);
      },
    });
    triggerRef.current = trigger;

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      trigger.kill();
      triggerRef.current = null;
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-neutral-950"
    >
      <VillaCanvas
        ref={canvasRef}
        totalFrames={TOTAL_FRAMES}
        initialPreloadCount={INITIAL_PRELOAD_COUNT}
        onInitialLoadComplete={handleInitialLoadComplete}
      />

      {/* Soft edge vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 58%, rgba(5, 5, 5, 0.48) 100%)",
        }}
      />

      {/* Subtle film grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 opacity-[0.035] mix-blend-overlay"
        style={{ backgroundImage: FILM_GRAIN_SVG }}
      />

      <RoomTimelineOverlays ref={overlaysRef} totalFrames={TOTAL_FRAMES} />

      <VillaHero
        isVisible={isInitialLoaded}
        hasScrolled={hasScrolled}
        onNavigate={handleNavigate}
      />

      <FloatingProgressNav
        activeRoomId={activeRoomId}
        isVisible={isInitialLoaded}
        onSelectRoom={scrollToRoom}
      />

      <CustomCursor />
    </section>
  );
}
