"use client";

import { useEffect, useRef, useState } from "react";

const CURVE = "M0 186 C 140 186, 200 130, 276 76 C 330 38, 370 18, 410 16";

/**
 * Trend line for the "Know what visitors ask" card. When the card scrolls into view the line draws itself from
 * left to right (1.6s), and the data point appears as the line reaches it (~1s in); both reset once the card
 * leaves the screen. With reduced motion the finished line shows without animating.
 */
export default function TrendLine() {
  const box = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setDrawn(entry.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="absolute left-0 top-10 h-48 w-full" aria-hidden>
      <svg
        className="h-full w-full overflow-visible drop-shadow-[0_0_6px_rgba(255,255,255,0.7)]"
        viewBox="0 0 410 192"
        preserveAspectRatio="none"
        fill="none"
      >
        {/* A solid mask path "draws" along the curve (pathLength 1), revealing the line from start to end. */}
        <mask id="trend-line-draw" maskUnits="userSpaceOnUse" x="-10" y="-10" width="430" height="212">
          <path
            d={CURVE}
            stroke="#FFFFFF"
            strokeWidth="12"
            pathLength={1}
            strokeDasharray="1 1"
            className={drawn ? "motion-safe:transition-[stroke-dashoffset] motion-safe:duration-[1600ms] motion-safe:ease-in-out" : ""}
            style={{ strokeDashoffset: drawn ? 0 : 1 }}
          />
        </mask>
        <path
          d={CURVE}
          mask="url(#trend-line-draw)"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {/* Centered on the curve point (276, 76) of the 410-wide line, so it follows the card width. */}
      <span
        className={`absolute left-[calc(276/410*100%-14px)] top-[62px] flex h-7 w-7 items-center justify-center motion-reduce:scale-100 motion-reduce:opacity-100 ${
          drawn
            ? "scale-100 opacity-100 motion-safe:transition-[opacity,transform] motion-safe:delay-[1000ms] motion-safe:duration-200"
            : "scale-50 opacity-0"
        }`}
      >
        <span className="absolute inset-0 rounded-full bg-white opacity-15" />
        <span className="relative h-3 w-3 rounded-full border-[2.5px] border-white bg-primary" />
      </span>
    </div>
  );
}
