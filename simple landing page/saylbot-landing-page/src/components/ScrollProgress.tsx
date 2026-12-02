"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  width: number;
  height: number;
  /** Extra scroll distance (in vh) the stage stays pinned while the animation plays. */
  scroll?: number;
  className?: string;
  children: React.ReactNode;
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Pins a fixed-size canvas scaled to fit the viewport and exposes scroll progress as CSS vars:
 * `--t` (cards, 0 → 1 over the first 70%) and `--b` (bot, 0 → 1 over the last 60%). Scrolling up reverses it.
 * The animation starts once the canvas top reaches the top of the screen.
 */
export default function ScrollProgress({ width, height, scroll = 120, className = "", children }: Props) {
  const outer = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top } = el.getBoundingClientRect();
      const p = clamp(-top / ((scroll / 100) * window.innerHeight));
      el.style.setProperty("--t", clamp(p / 0.7).toFixed(3));
      el.style.setProperty("--b", clamp((p - 0.4) / 0.6).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = () => {
      setScale(Math.min(1, el.clientWidth / width, Math.max(0, window.innerHeight - 16) / height));
      onScroll();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [width, height, scroll]);

  const s = scale ?? 1;

  return (
    <div
      ref={outer}
      className={`relative ${className}`}
      style={{ height: `calc(${height * s}px + ${scroll}vh)`, ["--t" as string]: 0, ["--b" as string]: 0 }}
    >
      <div
        className="sticky top-0 mx-auto overflow-visible"
        style={{ width: width * s, height: height * s, visibility: scale === null ? "hidden" : "visible" }}
      >
        <div className="relative overflow-visible" style={{ width, height, transform: `scale(${s})`, transformOrigin: "top left" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
