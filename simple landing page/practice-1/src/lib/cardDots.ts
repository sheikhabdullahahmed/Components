import hands from "../data/hands.json";

export type HandName = keyof typeof hands.cards;

const DURATION = 900; // ms

/** Draws a hand from small squares in a few flat shades. Returns a cleanup function. */
export function mountCardDots(canvas: HTMLCanvasElement, hand: HandName) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const { cols, map } = hands.cards[hand];
  const shades = getComputedStyle(canvas).getPropertyValue("--shades").split(",").map((s) => s.trim());
  const dots = map.flatMap((row, r) =>
    [...row].flatMap((key, c) => {
      if (key === ".") return [];
      const tone = (key.charCodeAt(0) - 97) / 25;
      const shade = Math.min(shades.length - 1, Math.floor(tone * shades.length));
      return [{ c, r, shade, delay: c / cols }];
    }),
  );

  let frame = 0;
  let start: number | null = null;
  let shown = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const draw = (progress: number) => {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (canvas.width !== Math.round(width * ratio)) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const cell = width / cols;
    shades.forEach((color, shade) => {
      ctx.fillStyle = color;
      for (const d of dots) {
        if (d.shade !== shade) continue;
        const t = Math.min(1, Math.max(0, progress * 1.6 - d.delay * 0.6));
        const size = cell * 0.84 * (1 - (1 - t) ** 3);
        const inset = (cell - size) / 2;
        ctx.fillRect(d.c * cell + inset, d.r * cell + inset, size, size);
      }
    });
  };

  const step = (now: number) => {
    start ??= now;
    const progress = Math.min(1, (now - start) / DURATION);
    draw(progress);
    if (progress < 1) frame = requestAnimationFrame(step);
    else shown = true;
  };

  const resize = new ResizeObserver(() => {
    if (shown) draw(1);
  });
  resize.observe(canvas);

  const seen = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      frame = requestAnimationFrame(step);
    },
    { threshold: 0.3 },
  );
  if (!shown) seen.observe(canvas);

  return () => {
    resize.disconnect();
    seen.disconnect();
    cancelAnimationFrame(frame);
  };
}
