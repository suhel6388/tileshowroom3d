"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis, { type LenisOptions } from "lenis";
import "lenis/dist/lenis.css";

export interface UseLenisOptions {
  /** Whether smooth scrolling is active. Set to false to pause scrolling (e.g. during preload). */
  enabled?: boolean;
  /** Optional overrides for the underlying Lenis instance. */
  lenisOptions?: LenisOptions;
}

const DEFAULT_LENIS_OPTIONS: LenisOptions = {
  lerp: 0.075,
  smoothWheel: true,
  wheelMultiplier: 0.9,
  touchMultiplier: 1.5,
  syncTouch: true,
};

/**
 * Initializes Lenis smooth scrolling and synchronizes it with GSAP ScrollTrigger
 * via the GSAP ticker. Cleans up listeners, ticker callback, and Lenis instance on unmount.
 */
export function useLenis({ enabled = true, lenisOptions }: UseLenisOptions = {}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      ...DEFAULT_LENIS_OPTIONS,
      ...lenisOptions,
    });
    lenisRef.current = lenis;

    const handleScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", handleScroll);

    const handleTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(handleTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(handleTick);
      lenis.off("scroll", handleScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [lenisOptions]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (enabled) {
      lenis.start();
    } else {
      lenis.stop();
    }
  }, [enabled]);

  return lenisRef;
}

export default useLenis;
