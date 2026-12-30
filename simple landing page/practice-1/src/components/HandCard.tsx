import { useEffect, useRef } from "react";
import { mountCardDots, type HandName } from "../lib/cardDots";

export type HandCardProps = {
  hand: HandName;
  color: "blue" | "sky" | "sand";
  title: string;
  text: string;
};

export function HandCard({ hand, color, title, text }: HandCardProps) {
  const canvas = useRef<HTMLCanvasElement>(null);

  // The dot colors come from the card's CSS, so a new color means a redraw.
  useEffect(() => {
    if (!canvas.current) return;
    return mountCardDots(canvas.current, hand);
  }, [hand, color]);

  return (
    <li className={`card card-${color}`}>
      <canvas ref={canvas} className="card-dots" aria-hidden="true" />
      <h2>{title}</h2>
      <p>{text}</p>
    </li>
  );
}
