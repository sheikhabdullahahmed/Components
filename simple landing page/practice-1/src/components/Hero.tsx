import { useEffect, useRef } from "react";
import { mountHeroDots } from "../lib/heroDots";

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!hero.current || !canvas.current) return;
    return mountHeroDots(canvas.current, hero.current);
  }, []);

  return (
    <section ref={hero} className="hero">
      <canvas ref={canvas} className="hero-dots" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow">Home visits for older adults</p>
        <h1>
          Someone good,
          <br />
          close by
        </h1>
        <p className="lead">
          The same familiar person at the door every week, for company, errands and a proper chat.
        </p>
        <a className="button" href="#next">
          Meet your visitor
          <svg
            viewBox="0 0 16 16"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>
      </div>
    </section>
  );
}
