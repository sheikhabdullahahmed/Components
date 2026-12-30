import hands from "../data/hands.json";

type HandDot = { x: number; y: number; r: number; side: number; delay: number };
type GridDot = { x: number; y: number; r: number; a: number };

const { cols, rows, left, right } = hands;
const RIGHT_DROP = 20; // rows the right hand sits lower, so the fingertips nearly meet
const INTRO = 1300; // ms
const REACH = 110; // px around the pointer where dots swell

/** Average darkness of a step x step block, or -1 where it is mostly empty. */
function toneAt(map: string[], r: number, c: number, step: number) {
  let sum = 0;
  let hits = 0;
  for (let j = 0; j < step; j++)
    for (let i = 0; i < step; i++) {
      const key = map[r + j]?.[c + i] ?? ".";
      if (key === ".") continue;
      sum += (key.charCodeAt(0) - 97) / 25;
      hits++;
    }
  return hits * 2 >= step * step ? sum / hits : -1;
}

/** Draws the two reaching hands and the fading grid. Returns a cleanup function. */
export function mountHeroDots(canvas: HTMLCanvasElement, hero: HTMLElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const styles = getComputedStyle(document.documentElement);
  const color = styles.getPropertyValue("--dot").trim();
  const soft = styles.getPropertyValue("--dot-soft").trim();

  let width = 0;
  let height = 0;
  let dots: HandDot[] = [];
  let grid: GridDot[] = [];
  let frame = 0;
  let start: number | null = null;
  const pointer = { x: 0, y: 0, power: 0, target: 0 };

  const layout = () => {
    ({ width, height } = hero.getBoundingClientRect());
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const small = width < 1000;
    // On phones and tablets the hands are bigger than their half, so the arms run off screen.
    const cell = small
      ? Math.min((width * 0.62) / cols, (height * 0.48) / (rows + RIGHT_DROP))
      : Math.min((width * 0.395) / cols, ((height - 70) * 0.84) / (rows + RIGHT_DROP));
    const step = cell < 2.4 ? 2 : 1; // fewer, larger dots at small sizes
    const pitch = cell * step;
    const inset = small ? Math.max(0, cell * cols - width * 0.48) : 0;
    const top = height - (rows + RIGHT_DROP) * cell - (small ? 40 : 56);

    dots = [];
    const add = (map: string[], originX: number, originY: number, side: number) => {
      for (let r = 0; r < rows; r += step)
        for (let c = 0; c < cols; c += step) {
          const tone = toneAt(map, r, c, step);
          if (tone < 0) continue;
          const x = originX + c * cell + pitch / 2;
          dots.push({
            x,
            y: originY + r * cell + pitch / 2,
            r: pitch * (0.15 + 0.33 * tone), // stays under half, so dots never touch
            side,
            delay: (side < 0 ? x : width - x) / width,
          });
        }
    };
    add(left, -inset, top, -1);
    add(right, width - cols * cell + inset, top + RIGHT_DROP * cell, 1);

    grid = [];
    const gap = small ? 10 : 12;
    const lines = 11;
    for (let i = 0; i < lines; i++) {
      const t = 1 - i / lines;
      for (let x = (width % gap) / 2; x <= width; x += gap)
        grid.push({ x, y: height - 8 - i * gap, r: 0.5 + 1.5 * t, a: t * t });
    }
    draw(performance.now());
  };

  const draw = (now: number) => {
    if (start === null) start = now;
    const elapsed = reduced.matches ? Infinity : now - start;
    pointer.power += (pointer.target - pointer.power) * 0.12;
    if (Math.abs(pointer.target - pointer.power) < 0.01) pointer.power = pointer.target;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = soft;
    for (const d of grid) {
      ctx.globalAlpha = d.a;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    ctx.fillStyle = color;
    ctx.beginPath();
    for (const d of dots) {
      const t = Math.min(1, Math.max(0, (elapsed - d.delay * 700) / 600));
      if (t === 0) continue;
      const ease = 1 - (1 - t) ** 3;
      let x = d.x + d.side * (1 - ease) * 40;
      let y = d.y;
      let r = d.r * ease;
      if (pointer.power) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const far = Math.hypot(dx, dy);
        if (far < REACH) {
          const pull = (1 - far / REACH) ** 2 * pointer.power;
          x += (dx / (far || 1)) * pull * 12;
          y += (dy / (far || 1)) * pull * 12;
          r *= 1 + pull * 0.5;
        }
      }
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    }
    ctx.fill();

    if (elapsed < INTRO || pointer.power !== pointer.target) request();
  };

  const request = () => {
    if (!frame) frame = requestAnimationFrame((now) => { frame = 0; draw(now); });
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || reduced.matches) return;
    const box = hero.getBoundingClientRect();
    pointer.x = event.clientX - box.left;
    pointer.y = event.clientY - box.top;
    pointer.target = 1;
    request();
  };
  const onLeave = () => {
    pointer.target = 0;
    request();
  };

  hero.addEventListener("pointermove", onMove);
  hero.addEventListener("pointerleave", onLeave);
  const resize = new ResizeObserver(layout);
  resize.observe(hero);

  return () => {
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerleave", onLeave);
    resize.disconnect();
    cancelAnimationFrame(frame);
  };
}
