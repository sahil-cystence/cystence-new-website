/* Geometry of Symmetry's "Every task" isometric scene (1300×709 stage coordinates).
   Every shape sits on one plane: matrix(0.83205 -0.5547 0.830139 0.557556 e f). */

export const ISO = "0.83205 -0.5547 0.830139 0.557556";
const [A, B, C, D] = [0.83205, -0.5547, 0.830139, 0.557556];
const DET = A * D - B * C;
const r3 = (v: number) => +v.toFixed(3);

export const iso = (e: number, f: number, x: number, y: number): [number, number] => [e + A * x + C * y, f + B * x + D * y];
export const unIso = (dx: number, dy: number): [number, number] => [(D * dx - C * dy) / DET, (A * dy - B * dx) / DET];
export const mat = (e: number, f: number) => `matrix(${ISO} ${r3(e)} ${r3(f)})`;
export const matCss = (e: number, f: number) => `matrix(${ISO.split(" ").join(", ")}, ${r3(e)}, ${r3(f)})`;

/* Rounded rect path in plane units. */
export function rr(x: number, y: number, w: number, h: number, r: number) {
  const [X, Y] = [x + w, y + h];
  return `M${r3(x + r)} ${r3(y)}H${r3(X - r)}A${r} ${r} 0 0 1 ${r3(X)} ${r3(y + r)}V${r3(Y - r)}A${r} ${r} 0 0 1 ${r3(X - r)} ${r3(Y)}H${r3(x + r)}A${r} ${r} 0 0 1 ${r3(x)} ${r3(Y - r)}V${r3(y + r)}A${r} ${r} 0 0 1 ${r3(x + r)} ${r3(y)}Z`;
}

export type Hue = "green" | "yellow" | "blue";
export const HUES: Record<Hue, { tint: string; glow: string; ink: string }> = {
  green: { tint: "#40AA4A", glow: "#A9F2C0", ink: "#2f8f3a" },
  yellow: { tint: "#FAC344", glow: "#FAC344", ink: "#d99a12" },
  blue: { tint: "#6CBEE4", glow: "#6CBEE4", ink: "#2f97c9" },
};

/* Centre tile origin. */
export const CE = 530;
export const CF = 401.877;
export const V = (x: number, y: number) => iso(CE, CF, x, y);

/* Seven source tiles in Symmetry's order (es): meet, asana, calendar, gmail, slot, slack, outlook. */
export const KEYS = ["meet", "asana", "calendar", "gmail", "slot", "slack", "outlook"] as const;
export type Key = (typeof KEYS)[number];
export const TILES: Record<Key, { e: number; f: number; hue: Hue }> = {
  meet: { e: 287, f: 406.939, hue: "green" },
  asana: { e: 227, f: 284.938, hue: "yellow" },
  calendar: { e: 530, f: 244.938, hue: "blue" },
  gmail: { e: 773, f: 245.938, hue: "yellow" },
  slot: { e: 1016, f: 328.938, hue: "yellow" },
  slack: { e: 832, f: 529.939, hue: "blue" },
  outlook: { e: 345.66, f: 529.103, hue: "blue" },
};
/* Loop order (el) and the three bubbles shown in the still frame (ei). */
export const ORDER: Key[] = ["gmail", "asana", "slack", "outlook", "calendar", "slot", "meet"];
export const STILL: Key[] = ["meet", "gmail", "slack"];

/* Wires, source corner to centre edge. */
const ey = (k: Key, x: number, y: number) => {
  const [sx, sy] = iso(TILES[k].e, TILES[k].f, x, y);
  return unIso(sx - CE, sy - CF);
};
const line = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${r3(x)} ${r3(y)}`).join("");
const viaCentre = (pts: [number, number][]) => line(pts.map(([x, y]) => V(x, y)));
const wa = ey("asana", 72, 72);
const wc = ey("calendar", 0, 72);
const ws = ey("slot", 0, 0);
export const WIRES: Record<Key, string> = {
  meet: viaCentre([[-79.2, -68.75], [-79.2, 40], [-5.53, 40]]),
  asana: viaCentre([wa, [44, wa[1]], [44, -2]]),
  calendar: viaCentre([wc, [100, wc[1]], [100, -2]]),
  gmail: "M832 286.5L892.5 327.5L831.5 368L771 327L709 368",
  slot: viaCentre([ws, [120, ws[1]], [120, 146]]),
  slack: "M832 530.5L709.5 448",
  outlook: viaCentre([[-153.95, 76.3], [-153.95, 150.2], [-79.3, 150.2], [-79.3, 76.3], [-6.18, 76.3]]),
};

/* Bubbles: plane origin (e,f), anchor x along the plane, alignment (0 left, .5 centre, 1 right). */
const share = { e: 375, f: 454.979, w: 155 };
const reply = { e: 773, f: 351.345 };
const send = { e: 742, f: 530.197, w: 159 };
export const BUBBLES: Record<Key, { e: number; f: number; x: number; y: number; align: 0 | 0.5 | 1 }> = {
  meet: { e: share.e, f: share.f, x: share.w, y: 0, align: 1 },
  asana: { e: CE, f: CF, x: -36, y: -197, align: 0 },
  calendar: { e: CE, f: CF, x: 58, y: -55, align: 0 },
  gmail: { e: reply.e, f: reply.f, x: -6, y: 0, align: 0 },
  slot: { e: CE, f: CF, x: 92, y: 172, align: 0 },
  slack: { e: send.e, f: send.f, x: send.w / 2, y: 0, align: 0.5 },
  outlook: { e: CE, f: CF, x: -116.625, y: 99.3, align: 0.5 },
};
/* Slide-in direction (screen space unit vectors, ×10px). */
const eV: [number, number] = [A, B];
const eQ: [number, number] = [C, D];
const neg = ([x, y]: [number, number]): [number, number] => [-x, -y];
export const SLIDE: Record<Key, [number, number]> = {
  meet: neg(eQ),
  gmail: eV,
  slack: eQ,
  asana: neg(eQ),
  calendar: neg(eQ),
  slot: eQ,
  outlook: neg(eV),
};

/* Grid: plane lines every 73 units, faded by a radial mask (Symmetry's grid.svg, 1300×600 at y 109). */
export function gridPath() {
  const out: string[] = [];
  const lo = -1100;
  const hi = 1100;
  for (let k = -16; k <= 16; k++) {
    const x = -6 + 73 * k;
    const y = 3.4 + 73 * k;
    const [a1, b1] = V(x, lo);
    const [a2, b2] = V(x, hi);
    const [c1, d1] = V(lo, y);
    const [c2, d2] = V(hi, y);
    out.push(`M${r3(a1)} ${r3(b1 - 109)}L${r3(a2)} ${r3(b2 - 109)}`, `M${r3(c1)} ${r3(d1 - 109)}L${r3(c2)} ${r3(d2 - 109)}`);
  }
  return out.join("");
}

/* Centre leaves: the Cystence mark, centred in the middle 72 units of the 144 tile. */
/* The mark's stroked extent is ~622 units around (613, 604); it reads round, so it is drawn a bit larger
   than Symmetry's square leaf set (78 plane units) and clipped to the middle 96 units. */
export const MARK_SCALE = 78 / 622;
export const markTransform = `${mat(CE, CF)} translate(72 72) scale(${+MARK_SCALE.toFixed(5)}) translate(-613 -604)`;
export const markOffset = (cx: number, cy: number) => iso(0, 0, (cx - 613) * MARK_SCALE, (cy - 604) * MARK_SCALE);

/* Phone layout (Symmetry's Phone scene, 460×350 stage). */
export const PH = { ox: 147, oy: 172 };
export const phoneAt = (x: number, y: number): [number, number] => [PH.ox + A * x + C * y, PH.oy + B * x + D * y];
export const phoneHold = ([x, y]: [number, number]): [number, number] => {
  const a = x + (A + C) * 50;
  const s = y + 36 + (B + D) * 50;
  const l = A * D - B * C;
  return [(D * a - C * s) / l, (A * s - B * a) / l];
};
