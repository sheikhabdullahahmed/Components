"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  width: number;
  height: number;
  className?: string;
  children: React.ReactNode;
};

export default function ScaledCanvas({ width, height, className = "", children }: Props) {
  const outer = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const update = () => setScale(Math.min(1, el.clientWidth / width));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  const s = scale ?? 1;

  return (
    <div
      ref={outer}
      className={`mx-auto w-full overflow-hidden ${className}`}
      style={{ maxWidth: width, height: height * s, visibility: scale === null ? "hidden" : "visible" }}
    >
      <div
        className="relative"
        style={{ width, height, transform: `scale(${s})`, transformOrigin: "top left" }}
      >
        {children}
      </div>
    </div>
  );
}
