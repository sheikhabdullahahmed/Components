"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  className?: string;
  /** Share of the element that must be visible to count as in view. */
  threshold?: number;
  children: React.ReactNode;
};

/**
 * Sets `data-in-view="true"` on its element while it is on screen, so children can animate with
 * `group-data-[in-view=true]:…` classes (the element is a Tailwind `group`). It resets when it leaves the screen.
 */
export default function InView({ className = "", threshold = 0.3, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <div ref={ref} className={`group ${className}`} data-in-view={inView}>
      {children}
    </div>
  );
}
