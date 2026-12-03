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
 * Pins a fixed-size canvas scaled to the viewport width and exposes scroll progress as CSS vars:
 * `--b` (bot, 0 → 1 over the first half) and `--t` (cards, 0 → 1 from 20% to the end). Scrolling up reverses it.
 * The canvas pins with its top at the top of the screen, so the top cards are fully visible when the animation
 * starts. When it is taller than the screen, `--pan` slides it up in step with the cards (`--t`) until its bottom
 * edge reaches the bottom of the screen, bringing the bottom cards and the bot into view.
 */
export default function ScrollProgress({ width, height, scroll = 120, className = "", children }: Props) {
  const outer = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);
  // How far the canvas sticks out below the screen (≤ 0); the pan distance.
  const [overflow, setOverflow] = useState(0);

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const { top } = el.getBoundingClientRect();
      const p = clamp(-top / ((scroll / 100) * vh));
      const pan = Math.min(0, vh - height * Math.min(1, el.clientWidth / width));
      const t = clamp((p - 0.2) / 0.8);
      el.style.setProperty("--b", clamp(p / 0.5).toFixed(3));
      el.style.setProperty("--t", t.toFixed(3));
      // Pan in step with the cards: they travel down further than the view moves up, so none leave the top.
      el.style.setProperty("--pan", `${(t * pan).toFixed(1)}px`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = () => {
      const s = Math.min(1, el.clientWidth / width);
      setScale(s);
      setOverflow(Math.min(0, window.innerHeight - height * s));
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
      // Pinned until the animation ends (p = 1). By then the canvas has panned up by `overflow`, so the negative
      // bottom margin pulls the next section up to meet it, with no gap and no dead scroll.
      style={{
        height: `calc(${height * s}px + ${scroll}vh)`,
        marginBottom: overflow,
        ["--t" as string]: 0,
        ["--b" as string]: 0,
        ["--pan" as string]: "0px",
      }}
    >
      <div
        className="sticky top-0 mx-auto overflow-visible"
        style={{
          width: width * s,
          height: height * s,
          transform: "translateY(var(--pan))",
          visibility: scale === null ? "hidden" : "visible",
        }}
      >
        <div className="relative overflow-y-clip" style={{ width, height, transform: `scale(${s})`, transformOrigin: "top left" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
