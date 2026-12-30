// Renders simple 3D hands (hero and cards) and samples them into halftone dot sizes.
// Run: node tools/generate-hands.mjs   (writes src/data/hands.json)
import { writeFileSync } from "node:fs";

const HERO = { width: 270, height: 205, cols: 92 }; // width and height in model space
const CARD = { width: 240, height: 150, cols: 88 };

// A limb is a chain of [x, y, z, radius] joints; z points at the viewer.
// k is how softly the limb melts into the rest of the hand.
// Fingers (finger: true) also get joint wrinkles and a nail.
// Ridges are tendons and veins: [x1, y1, x2, y2, height, width].
const reaching = {
  limbs: [
    { k: 1, p: [[-40, 54, 0, 41], [36, 74, 0, 36], [84, 88, 0, 32]] },
    { k: 16, p: [[76, 80, 6, 25], [120, 78, 12, 20], [158, 82, 14, 15]] },
    { k: 12, p: [[76, 88, 8, 26], [116, 92, 16, 20], [152, 97, 18, 15.5]] },
    { k: 12, p: [[76, 96, 6, 26], [108, 104, 12, 19], [138, 109, 14, 14.5]] },
    { k: 12, p: [[76, 100, 0, 25], [100, 112, 6, 17], [122, 119, 6, 13]] },
    { k: 5, finger: true, p: [[158, 82, 14, 15], [203, 100, 16, 12.5], [234, 127, 12, 11], [254, 158, 8, 8.5]] },
    { k: 3, finger: true, p: [[152, 97, 18, 16], [192, 121, 26, 13.5], [211, 153, 24, 12], [217, 187, 18, 9.5]] },
    { k: 3, finger: true, p: [[138, 109, 14, 15], [170, 135, 17, 13], [187, 163, 14, 11.5], [194, 188, 9, 9]] },
    { k: 3, finger: true, p: [[122, 119, 8, 13.5], [146, 143, 11, 12], [161, 165, 8, 10.5], [168, 185, 3, 8.5]] },
    { k: 18, finger: true, thumb: true, p: [[74, 96, 20, 23], [97, 128, 28, 15.5], [112, 152, 31, 12.5], [126, 175, 28, 9.5]] },
  ],
  ridges: [
    [70, 72, 158, 74, 2.6, 4], [74, 82, 150, 92, 2.8, 4], [78, 94, 136, 106, 2.4, 3.5],
    [0, 62, 66, 74, 1.6, 4], [20, 50, 92, 66, 1.4, 3], [92, 66, 124, 84, 1.4, 2.5],
  ],
};

const pointing = {
  limbs: [
    { k: 1, p: [[-50, 34, -6, 54], [22, 66, -4, 41], [70, 80, 0, 31]] },
    { k: 14, p: [[62, 74, 6, 25], [104, 62, 12, 19], [142, 56, 14, 14.5]] },
    { k: 11, p: [[62, 82, 8, 26], [102, 78, 14, 19], [136, 78, 15, 15]] },
    { k: 11, p: [[62, 86, 4, 26], [94, 94, 8, 19], [118, 100, 9, 14.5]] },
    { k: 11, p: [[62, 88, -2, 25], [82, 102, 0, 18], [98, 112, 0, 13.5]] },
    { k: 5, finger: true, p: [[142, 56, 14, 15.5], [184, 48, 17, 13.5], [218, 52, 14, 12], [249, 62, 9, 9]] },
    { k: 3, finger: true, p: [[136, 78, 15, 15.5], [180, 94, 24, 14], [189, 130, 23, 12.5], [179, 164, 17, 10]] },
    { k: 3, finger: true, p: [[118, 100, 9, 15], [155, 119, 14, 13.5], [165, 152, 12, 12], [156, 183, 7, 9.5]] },
    { k: 3, finger: true, p: [[98, 114, 0, 13.5], [131, 134, 5, 12], [142, 160, 3, 10.5], [134, 182, -2, 8.5]] },
    { k: 18, finger: true, thumb: true, p: [[60, 84, 16, 21], [96, 93, 32, 16], [128, 104, 41, 13], [156, 106, 41, 10]] },
  ],
  ridges: [
    [52, 62, 142, 46, 2.4, 4], [56, 72, 136, 70, 2.2, 3.5],
    [0, 40, 62, 68, 1.6, 4], [14, 74, 74, 88, 1.4, 3], [62, 66, 96, 78, 1.4, 2.5],
  ],
};

const mirror = (limbs, width) => limbs.map((l) => ({ ...l, p: l.p.map(([x, ...rest]) => [width - x, ...rest]) }));

const heartHalf = [
  { k: 1, p: [[4, 190, -4, 21], [30, 128, 0, 18], [44, 98, 0, 19]] },
  { k: 12, p: [[40, 104, 2, 19], [45, 80, 4, 15], [48, 62, 6, 11]] },
  { k: 4, finger: true, p: [[48, 66, -14, 9.5], [58, 24, -16, 8.5], [88, 10, -16, 8], [112, 28, -14, 6.5]] },
  { k: 4, finger: true, p: [[48, 66, -2, 10.5], [62, 30, -4, 9], [90, 16, -4, 8.5], [113, 36, -4, 7]] },
  { k: 4, finger: true, p: [[48, 66, 10, 11], [66, 37, 10, 9.5], [91, 25, 9, 9], [112, 46, 7, 7.5]] },
  { k: 12, finger: true, thumb: true, p: [[46, 100, 10, 14], [70, 99, 16, 10.5], [92, 105, 16, 9.5], [113, 121, 14, 7.5]] },
];
const heart = { limbs: [...heartHalf, ...mirror(heartHalf, 240)], ridges: [] };

const palm = {
  limbs: [
    { k: 1, p: [[-24, 150, 0, 23], [36, 122, 0, 19], [70, 106, 0, 20]] },
    { k: 14, p: [[66, 106, 2, 21], [100, 94, 0, 19], [130, 80, 0, 11]] },
    { k: 14, p: [[66, 110, 4, 21], [100, 106, 4, 19], [126, 104, 6, 12]] },
    { k: 4, finger: true, p: [[124, 80, -4, 11], [160, 66, -4, 9], [186, 53, 2, 8], [206, 40, 8, 6.5]] },
    { k: 4, finger: true, p: [[128, 88, 2, 11], [168, 79, 2, 9.5], [198, 67, 7, 8.5], [222, 53, 13, 7]] },
    { k: 4, finger: true, p: [[126, 98, 8, 11], [164, 95, 9, 9.5], [193, 85, 14, 8.5], [215, 72, 20, 7]] },
    { k: 4, finger: true, p: [[118, 108, 12, 10.5], [150, 111, 14, 8.5], [174, 104, 18, 7.5], [193, 93, 23, 6]] },
    { k: 16, finger: true, thumb: true, p: [[76, 94, 6, 18], [98, 66, 12, 12], [122, 46, 14, 10], [146, 36, 14, 7.5]] },
  ],
  ridges: [[84, 92, 118, 100, -3, 5], [92, 108, 122, 92, -2.4, 4]],
};

const shake = {
  limbs: [
    { k: 1, p: [[-30, 26, -8, 27], [46, 56, -4, 21], [92, 74, -2, 23]] },
    { k: 8, p: [[270, 26, 0, 27], [194, 56, 4, 21], [160, 70, 8, 23], [132, 78, 12, 21]] },
    { k: 4, finger: true, p: [[134, 62, 24, 11], [103, 60, 30, 9.5], [82, 72, 24, 8.5], [74, 88, 14, 7]] },
    { k: 4, finger: true, p: [[132, 76, 26, 11], [101, 78, 33, 9.5], [83, 91, 26, 8.5], [80, 106, 14, 7]] },
    { k: 4, finger: true, p: [[132, 90, 24, 10.5], [104, 95, 31, 9], [89, 107, 24, 8], [90, 120, 12, 6.5]] },
    { k: 4, finger: true, p: [[136, 101, 18, 9.5], [113, 110, 25, 8], [102, 120, 18, 7], [105, 130, 8, 6]] },
    { k: 4, finger: true, p: [[138, 94, -2, 13], [157, 100, 8, 10], [170, 95, 17, 8.5], [173, 84, 23, 7]] },
    { k: 4, finger: true, p: [[124, 104, -6, 13], [143, 112, 4, 9.5], [156, 110, 13, 8], [161, 101, 20, 6.5]] },
    { k: 12, finger: true, thumb: true, p: [[88, 58, 10, 15], [112, 45, 26, 11], [136, 44, 36, 9.5], [158, 53, 38, 7.5]] },
  ],
  ridges: [],
};

function limbDistance(x, y, z, joints) {
  let best = 1e9;
  for (let i = 0; i < joints.length - 1; i++) {
    const a = joints[i], b = joints[i + 1];
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const t = Math.max(0, Math.min(1,
      ((x - a[0]) * dx + (y - a[1]) * dy + (z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz)));
    // Slimmer between joints, so the knuckles show.
    const r = a[3] + (b[3] - a[3]) * t - Math.sin(Math.PI * t) * 0.5;
    const d = Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t, z - a[2] - dz * t) - r;
    // Blend the segments so joints bend instead of creasing.
    const k = r * 0.45;
    const h = Math.max(k - Math.abs(best - d), 0) / k;
    best = Math.min(best, d) - (h * h * k) / 4;
  }
  return best;
}

function ridgeHeight(ridges, x, y) {
  let sum = 0;
  for (const [x1, y1, x2, y2, height, width] of ridges) {
    const dx = x2 - x1, dy = y2 - y1;
    const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)));
    const off = Math.hypot(x - x1 - dx * t, y - y1 - dy * t) / width;
    sum += height * Math.exp(-off * off) * Math.min(1, 4 * t * (1 - t) + 0.15);
  }
  return sum;
}

function distance(hand, x, y, z) {
  let body = 1e9, fingers = 1e9, k = 0;
  for (const limb of hand.limbs) {
    const l = limbDistance(x, y, z, limb.p);
    if (!limb.finger) {
      const h = Math.max(limb.k - Math.abs(body - l), 0) / limb.k;
      body = Math.min(body, l) - (h * h * limb.k) / 4;
    } else if (l < fingers) { fingers = l; k = limb.k; }
  }
  if (z > 8 && body < 12) body -= ridgeHeight(hand.ridges, x, y);
  // Fingers melt into the palm but never into each other.
  const h = Math.max(k - Math.abs(body - fingers), 0) / k;
  return Math.min(body, fingers) - (h * h * k) / 4;
}

const unit = (v) => { const l = Math.hypot(...v); return v.map((n) => n / l); };
const LIGHT = unit([-0.35, -0.62, 0.7]);
const BOUNCE = unit([0.25, 0.85, 0.45]); // soft light from below, so undersides keep their form
const line = (d, width) => Math.exp(-((d / width) ** 2));

/** Wrinkles over the two finger joints and the outline of the nail. */
function fingerDetail(hand, x, y, z, normal) {
  let owner = null, best = 1.2;
  for (const limb of hand.limbs) {
    const l = Math.abs(limbDistance(x, y, z, limb.p));
    if (l < best) { best = l; owner = limb; }
  }
  if (!owner?.finger) return 0;
  const p = owner.p;
  let mark = 0;
  for (const i of owner.thumb ? [2] : [1, 2]) {
    const ax = unit([p[i + 1][0] - p[i - 1][0], p[i + 1][1] - p[i - 1][1]]);
    const along = (x - p[i][0]) * ax[0] + (y - p[i][1]) * ax[1];
    const across = (y - p[i][1]) * ax[0] - (x - p[i][0]) * ax[1];
    if (Math.hypot(along, across) > p[i][3] * 1.3) continue;
    const curve = along + (across * across) / 40; // wrinkles wrap round the finger
    const fade = line(across, p[i][3] * 0.7); // strongest on top of the joint
    mark += 0.12 * (line(curve + 2.4, 1.2) + line(curve - 2.4, 1.2)) * fade;
  }
  const tip = p[3], ax = unit([tip[0] - p[2][0], tip[1] - p[2][1]]);
  const along = (x - tip[0]) * ax[0] + (y - tip[1]) * ax[1] + 1;
  const across = (y - tip[1]) * ax[0] - (x - tip[0]) * ax[1];
  const oval = Math.hypot(along / (tip[3] * 0.95), across / (tip[3] * 0.62));
  if (normal[2] > 0.2) mark += oval < 0.9 ? -0.12 : 0;
  return mark;
}

/** Darkness and depth at a point, or null where there is no hand. */
function shade(hand, x, y) {
  let z = 80, d = 0;
  for (let i = 0; i < 140 && z > -70; i++) {
    d = distance(hand, x, y, z);
    if (d < 0.05) break;
    z -= d * 0.8;
  }
  if (d >= 0.05) return null;
  const e = 0.4;
  const n = unit([
    distance(hand, x + e, y, z) - distance(hand, x - e, y, z),
    distance(hand, x, y + e, z) - distance(hand, x, y - e, z),
    distance(hand, x, y, z + e) - distance(hand, x, y, z - e),
  ]);
  const facing = n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2];
  const lit = Math.max(0, facing * 0.62 + 0.38) ** 1.7; // wrapped light, no hard rim
  const bounce = Math.max(0, n[0] * BOUNCE[0] + n[1] * BOUNCE[1] + n[2] * BOUNCE[2]);
  let open = 0;
  for (const s of [3, 7, 14]) open += Math.min(1, Math.max(0, distance(hand, x + n[0] * s, y + n[1] * s, z + n[2] * s) / s));
  open /= 3;
  const dark = 1.05 - 0.85 * lit * (0.45 + 0.55 * open) - 0.2 * open - 0.1 * bounce * open;
  return { dark: dark + fingerDetail(hand, x, y, z, n), z };
}

// One character per dot: "." is empty, a..z is small to large.
function sample(hand, { width, height, cols }) {
  const cell = width / cols, lines = Math.round(height / cell);
  const FINE = 3, step = cell / FINE;
  const w = cols * FINE, h = lines * FINE;
  const map = Array.from({ length: h }, (_, j) =>
    Array.from({ length: w }, (_, i) => shade(hand, (i + 0.5) * step, (j + 0.5) * step)));

  // Stretch the tones, so highlights go almost white and shadows almost solid.
  const all = map.flat().filter(Boolean).map((s) => s.dark).sort((a, b) => a - b);
  const low = all[Math.floor(all.length * 0.04)], high = all[Math.floor(all.length * 0.95)];
  const curve = (v) => { const t = Math.min(1, Math.max(0, (v - low) / (high - low))); return t * t * (3 - 2 * t) * 0.6 + t * 0.4; };

  // Where one finger passes in front of another, darken the one behind.
  const reach = Math.max(1, Math.round(2.2 / step));
  const tone = map.map((row, j) => row.map((s, i) => {
    if (!s) return null;
    let gap = 0;
    for (const [a, b] of [[reach, 0], [-reach, 0], [0, reach], [0, -reach]]) {
      const other = map[j + b]?.[i + a];
      if (other) gap = Math.max(gap, other.z - s.z);
    }
    return Math.min(1, Math.max(0, curve(s.dark) + 0.5 * Math.min(1, Math.max(0, gap - 5) / 6)));
  }));

  const rows = [];
  for (let r = 0; r < lines; r++) {
    let row = "";
    for (let c = 0; c < cols; c++) {
      let sum = 0, hits = 0;
      for (let j = 0; j < FINE; j++) for (let i = 0; i < FINE; i++) {
        const t = tone[r * FINE + j][c * FINE + i];
        if (t !== null) { sum += t; hits++; }
      }
      const cover = hits / (FINE * FINE);
      // Partly covered dots shrink, which keeps gaps clean and outlines smooth.
      row += cover < 0.4 ? "." : String.fromCharCode(97 + Math.round((sum / hits) * cover * 25));
    }
    rows.push(row);
  }
  return rows;
}

const left = sample(reaching, HERO);
const card = (hand) => { const map = sample(hand, CARD); return { cols: CARD.cols, rows: map.length, map }; };
const out = {
  cols: HERO.cols,
  rows: left.length,
  left,
  right: sample(pointing, HERO).map((r) => [...r].reverse().join("")),
  cards: { heart: card(heart), palm: card(palm), shake: card(shake) },
};
writeFileSync(new URL("../src/data/hands.json", import.meta.url), JSON.stringify(out, null, 1) + "\n");
