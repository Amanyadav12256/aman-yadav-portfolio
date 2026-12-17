"use client";

import { useEffect, useRef } from "react";
import { sectionIds } from "@/data/site";
import { setProgress } from "@/lib/progress";

const FRAME_COUNT = 96;
const KEYFRAMES = [0, 12, 24, 36, 48, 60, 72, 84, 95];
const SMOOTHING = 0.25;
const SETTLE = 0.002;
const WORKERS = 4;

/** Must match the media queries on the frame-0 preload links in app/layout.tsx. */
const MOBILE_QUERY = "(max-width: 767px)";
const FRAME_SETS = {
  desktop: { dir: "/video-frames", width: 1920, height: 1080 },
  mobile: { dir: "/video-frames/mobile", width: 960, height: 540 },
} as const;

/**
 * The scroll-scrubbed portrait: 96 frames painted on one canvas. Scroll position
 * (measured per section) picks the frame; a small easing loop smooths it.
 * Publishes the smoothed progress (0 .. sections - 1) to lib/progress.
 */
export default function ScrollPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    // Phones get the smaller frame set: 96 decoded 1920x1080 frames is ~800 MB of memory.
    const set = window.matchMedia(MOBILE_QUERY).matches ? FRAME_SETS.mobile : FRAME_SETS.desktop;
    canvas.width = set.width;
    canvas.height = set.height;
    const frameSrc = (i: number) => `${set.dir}/frame-${String(i).padStart(3, "0")}.webp`;

    const frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    const lastIndex = Math.max(1, sectionIds.length - 1);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;
    let lastDrawn = -1;
    let wanted = 0;
    let target = 0;
    let current = 0;
    let raf: number | null = null;

    // Paint the wanted frame, or the nearest frame that has loaded (+1, -1, +2, -2 ...).
    const draw = () => {
      let use = frames[wanted] ? wanted : -1;
      for (let d = 1; use === -1 && d < FRAME_COUNT; d++) {
        if (wanted - d >= 0 && frames[wanted - d]) use = wanted - d;
        else if (wanted + d < FRAME_COUNT && frames[wanted + d]) use = wanted + d;
      }
      const img = use === -1 ? null : frames[use];
      if (!img || use === lastDrawn) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      lastDrawn = use;
    };

    const load = (i: number) =>
      new Promise<void>((resolve) => {
        if (cancelled || frames[i]) return resolve();
        const img = new Image();
        img.decoding = "async";
        const done = () => {
          if (!cancelled) {
            frames[i] = img;
            draw();
          }
          resolve();
        };
        img.onload = () => {
          img.decode().then(done, done);
        };
        img.onerror = () => resolve();
        img.src = frameSrc(i);
      });

    // The frame for the current scroll position first, then key frames, then the rest with 4 workers.
    const loadAll = async () => {
      await load(wanted);
      await Promise.all(KEYFRAMES.map(load));
      const rest: number[] = [];
      for (let i = 0; i < FRAME_COUNT; i++) if (!frames[i] && !KEYFRAMES.includes(i)) rest.push(i);
      let next = 0;
      const worker = async () => {
        while (!cancelled && next < rest.length) await load(rest[next++]);
      };
      await Promise.all(Array.from({ length: WORKERS }, worker));
    };

    // Progress = section index + fraction of the way to the next section's top.
    const readProgress = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      const pos = sectionIds.map((id, i) => {
        if (i === 0) return 0;
        const el = document.getElementById(id);
        const top = el ? el.getBoundingClientRect().top + y : (i / lastIndex) * maxScroll;
        return Math.min(top, maxScroll);
      });
      const last = pos.length - 1;
      // Strictly increasing, and the last offset must stay reachable (<= maxScroll).
      for (let i = 1; i <= last; i++) if (pos[i] <= pos[i - 1]) pos[i] = pos[i - 1] + 1;
      if (pos[last] > maxScroll) {
        pos[last] = maxScroll;
        for (let i = last - 1; i > 0; i--) if (pos[i] >= pos[i + 1]) pos[i] = pos[i + 1] - 1;
      }
      if (y <= pos[0]) return 0;
      if (y >= pos[last]) return last;
      for (let i = 0; i < last; i++) {
        if (y < pos[i + 1]) return i + (y - pos[i]) / (pos[i + 1] - pos[i]);
      }
      return last;
    };

    const tick = () => {
      const diff = target - current;
      if (reduceMotion || Math.abs(diff) < SETTLE) {
        current = target;
        raf = null;
      } else {
        current += diff * SMOOTHING;
        raf = requestAnimationFrame(tick);
      }
      const t = Math.min(1, Math.max(0, current / lastIndex));
      wanted = Math.round(t * (FRAME_COUNT - 1));
      draw();
      setProgress(current);
    };

    const onScroll = () => {
      target = readProgress();
      if (raf === null) raf = requestAnimationFrame(tick);
    };

    target = readProgress();
    current = target;
    tick();
    void loadAll();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    // Section offsets also move when content changes height (fonts, accordion, images).
    const resizeObserver = new ResizeObserver(onScroll);
    resizeObserver.observe(document.body);

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      resizeObserver.disconnect();
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="portrait-stage absolute bottom-0 left-1/2 aspect-video h-[46dvh] -translate-x-1/2 sm:h-[52dvh] md:h-[56dvh] lg:left-[66%] lg:h-[100dvh]">
        <canvas
          ref={canvasRef}
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full select-none"
        />
      </div>
    </div>
  );
}
