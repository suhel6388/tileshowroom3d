"use client";

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

export interface VillaCanvasHandle {
  /** Renders the specified 0-based frame index onto the canvas. */
  renderFrame: (index: number) => void;
  /** Returns the total number of frames configured for the sequence. */
  getTotalFrames: () => number;
}

export interface VillaCanvasProps {
  /** Total number of frames in `/public/frames/`. Defaults to 941. */
  totalFrames?: number;
  /** Number of initial frames to preload before hiding the preloader. Defaults to 150. */
  initialPreloadCount?: number;
  /** 0-based frame index to display. Defaults to 0. */
  frameIndex?: number;
  /** Optional callback fired once the initial preload batch completes. */
  onInitialLoadComplete?: () => void;
  /** Optional className for the outer wrapper. */
  className?: string;
}

const DEFAULT_TOTAL_FRAMES = 941;
const DEFAULT_INITIAL_PRELOAD = 150;
const INITIAL_CONCURRENCY = 10;
const BACKGROUND_CONCURRENCY = 4;

function getFrameUrl(index: number): string {
  const padded = String(index + 1).padStart(4, "0");
  return `/frames/frame_${padded}.jpg`;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number
) {
  const imgWidth = img.naturalWidth;
  const imgHeight = img.naturalHeight;
  if (!imgWidth || !imgHeight || !canvasWidth || !canvasHeight) return;

  const canvasRatio = canvasWidth / canvasHeight;
  const imgRatio = imgWidth / imgHeight;

  let drawWidth = canvasWidth;
  let drawHeight = canvasHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (imgRatio > canvasRatio) {
    drawHeight = canvasHeight;
    drawWidth = canvasHeight * imgRatio;
    offsetX = (canvasWidth - drawWidth) / 2;
  } else {
    drawWidth = canvasWidth;
    drawHeight = canvasWidth / imgRatio;
    offsetY = (canvasHeight - drawHeight) / 2;
  }

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

function loadFrameImage(
  index: number,
  isCancelled: () => boolean
): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (isCancelled()) {
      resolve(null);
      return;
    }

    const img = new Image();
    img.decoding = "async";

    const cleanup = () => {
      img.onload = null;
      img.onerror = null;
    };

    img.onload = () => {
      cleanup();
      if (isCancelled()) {
        resolve(null);
        return;
      }
      resolve(img);
    };

    img.onerror = () => {
      cleanup();
      resolve(null);
    };

    img.src = getFrameUrl(index);
  });
}

async function runWithConcurrency(
  indices: number[],
  concurrency: number,
  isCancelled: () => boolean,
  onFrameLoaded: (index: number, img: HTMLImageElement | null) => void
) {
  let cursor = 0;

  const worker = async () => {
    while (!isCancelled()) {
      const current = cursor++;
      if (current >= indices.length) break;

      const frameIdx = indices[current];
      const img = await loadFrameImage(frameIdx, isCancelled);
      if (isCancelled()) break;

      onFrameLoaded(frameIdx, img);
    }
  };

  const workerCount = Math.min(concurrency, indices.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));
}

export const VillaCanvas = forwardRef<VillaCanvasHandle, VillaCanvasProps>(
  function VillaCanvas(
    {
      totalFrames = DEFAULT_TOTAL_FRAMES,
      initialPreloadCount = DEFAULT_INITIAL_PRELOAD,
      frameIndex = 0,
      onInitialLoadComplete,
      className = "",
    },
    ref
  ) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const framesRef = useRef<(HTMLImageElement | null)[]>([]);
    const currentFrameRef = useRef<number>(0);
    const lastDrawnFrameRef = useRef<number>(-1);
    const onInitialLoadCompleteRef = useRef(onInitialLoadComplete);
    onInitialLoadCompleteRef.current = onInitialLoadComplete;

    const effectiveInitialCount = Math.min(
      Math.max(1, initialPreloadCount),
      Math.max(1, totalFrames)
    );

    const [progress, setProgress] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isPreloaderMounted, setIsPreloaderMounted] = useState(true);

    const findNearestLoadedFrame = useCallback(
      (targetIndex: number): HTMLImageElement | null => {
        const frames = framesRef.current;
        const clamped = Math.max(0, Math.min(totalFrames - 1, Math.round(targetIndex)));

        if (frames[clamped]) return frames[clamped];

        // Fall back to the nearest already-cached frame so scrubbing never flashes blank.
        for (let offset = 1; offset < totalFrames; offset++) {
          if (clamped - offset >= 0 && frames[clamped - offset]) {
            return frames[clamped - offset];
          }
          if (clamped + offset < totalFrames && frames[clamped + offset]) {
            return frames[clamped + offset];
          }
        }
        return null;
      },
      [totalFrames]
    );

    const renderFrame = useCallback(
      (index: number, forceRedraw = false) => {
        const clamped = Math.max(0, Math.min(totalFrames - 1, Math.round(index)));
        currentFrameRef.current = clamped;

        if (!forceRedraw && lastDrawnFrameRef.current === clamped) {
          return;
        }

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;

        const img = findNearestLoadedFrame(clamped);
        if (!img) return;

        drawCoverImage(ctx, img, canvas.width, canvas.height);
        lastDrawnFrameRef.current = clamped;
      },
      [findNearestLoadedFrame, totalFrames]
    );

    useImperativeHandle(
      ref,
      () => ({
        renderFrame,
        getTotalFrames: () => totalFrames,
      }),
      [renderFrame, totalFrames]
    );

    // Sync canvas pixel dimensions to viewport/container & devicePixelRatio.
    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const updateSize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.getBoundingClientRect();
        const nextWidth = Math.max(1, Math.floor(rect.width * dpr));
        const nextHeight = Math.max(1, Math.floor(rect.height * dpr));

        if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
          canvas.width = nextWidth;
          canvas.height = nextHeight;
          renderFrame(currentFrameRef.current, true);
        }
      };

      updateSize();

      const observer = new ResizeObserver(updateSize);
      observer.observe(canvas);
      window.addEventListener("resize", updateSize);

      return () => {
        observer.disconnect();
        window.removeEventListener("resize", updateSize);
      };
    }, [renderFrame]);

    // Respond to declarative frameIndex prop updates.
    useEffect(() => {
      renderFrame(frameIndex);
    }, [frameIndex, renderFrame]);

    // Preload initial frames, reveal canvas, then cache remaining frames in the background.
    useEffect(() => {
      let cancelled = false;
      const isCancelled = () => cancelled;

      framesRef.current = new Array(totalFrames).fill(null);
      lastDrawnFrameRef.current = -1;
      setProgress(0);
      setIsLoaded(false);
      setIsPreloaderMounted(true);

      const initialIndices = Array.from(
        { length: effectiveInitialCount },
        (_, i) => i
      );
      const remainingIndices = Array.from(
        { length: Math.max(0, totalFrames - effectiveInitialCount) },
        (_, i) => effectiveInitialCount + i
      );

      let settledInitial = 0;

      const loadSequence = async () => {
        await runWithConcurrency(
          initialIndices,
          INITIAL_CONCURRENCY,
          isCancelled,
          (index, img) => {
            framesRef.current[index] = img;
            settledInitial += 1;
            const pct = Math.round((settledInitial / effectiveInitialCount) * 100);
            setProgress(pct);

            // Paint the first frame as soon as it arrives.
            if (index === currentFrameRef.current && img) {
              renderFrame(currentFrameRef.current, true);
            }
          }
        );

        if (cancelled) return;

        renderFrame(currentFrameRef.current, true);
        setProgress(100);
        setIsLoaded(true);
        onInitialLoadCompleteRef.current?.();

        if (remainingIndices.length === 0) return;

        const startBackgroundFetch = () => {
          if (cancelled) return;
          void runWithConcurrency(
            remainingIndices,
            BACKGROUND_CONCURRENCY,
            isCancelled,
            (index, img) => {
              framesRef.current[index] = img;
            }
          );
        };

        if (typeof window !== "undefined" && "requestIdleCallback" in window) {
          window.requestIdleCallback(startBackgroundFetch, { timeout: 500 });
        } else {
          setTimeout(startBackgroundFetch, 0);
        }
      };

      void loadSequence();

      return () => {
        cancelled = true;
      };
    }, [effectiveInitialCount, renderFrame, totalFrames]);

    // Unmount preloader overlay after its fade-out transition finishes.
    useEffect(() => {
      if (!isLoaded) return;
      const timer = setTimeout(() => {
        setIsPreloaderMounted(false);
      }, 650);
      return () => clearTimeout(timer);
    }, [isLoaded]);

    return (
      <div
        className={`relative h-screen w-full overflow-hidden bg-neutral-950 ${className}`}
      >
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          aria-label="3D Villa image sequence"
        />

        {isPreloaderMounted && (
          <div
            role="status"
            aria-live="polite"
            aria-hidden={isLoaded}
            className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-neutral-950 text-neutral-100 transition-opacity duration-500 ease-out ${
              isLoaded ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          >
            <div className="flex w-64 flex-col items-center gap-4">
              <span className="text-xs font-medium tracking-[0.28em] text-neutral-400 uppercase">
                Loading Experience
              </span>

              <span className="font-mono text-5xl font-light tracking-tight tabular-nums text-white">
                {progress}%
              </span>

              <div className="h-[2px] w-full overflow-hidden rounded-full bg-neutral-800">
                <div
                  className="h-full bg-[#D4AF37] transition-[width] duration-150 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
);

export default VillaCanvas;
