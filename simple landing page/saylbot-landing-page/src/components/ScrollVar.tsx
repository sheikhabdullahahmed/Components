"use client";

import { useEffect, useRef } from "react";

type Props = {
  className?: string;
  /** Shortest scroll distance the animation plays over, as a fraction of the screen height. */
  minRange?: number;
  children: React.ReactNode;
};

/**
 * Sets `--p` (0 → 1) on its element for CSS-driven scroll animations. It starts once the whole element is on
 * screen (its bottom reaches the bottom of the screen) and finishes when its top reaches the top of the screen,
 * or after `minRange` of the screen height if that is longer, so short screens still play it slowly.
 */
export default function ScrollVar({ className = "", minRange = 0.55, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const start = window.innerHeight - height;
      const p = (start - top) / Math.max(start, minRange * window.innerHeight);
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [minRange]);

  return (
    <div ref={ref} className={className} style={{ ["--p" as string]: 0 }}>
      {children}
    </div>
  );
}
