"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { bezier, clamp01, useInView, useReducedMotion, useReveal } from "./meetReveal";

/* The four shapes at the right of the Meet card, with Symmetry's assembly story:
   circle pops, leaf rises, the pair slides in, then the whole set turns a quarter wheel. */

type K = "L1" | "G" | "L2" | "Y";
type St = { x: number; y: number; r: number; s: number; o: number };
const L = (x = 0, y = 0, r = 0, s = 1, o = 1): St => ({ x, y, r, s, o });

const PIECES: { k: K; cls: string; left: number; top: number; w: number; h: number; z: number; dx: number; dy: number }[] = [
  { k: "L1", cls: "leaf-l", left: -12, top: -12, w: 244, h: 244, z: 3, dx: -1, dy: -1 },
  { k: "G", cls: "dot-g", left: 223, top: -12, w: 230, h: 229, z: 4, dx: 1, dy: -1 },
  { k: "L2", cls: "leaf-r", left: 208, top: 208, w: 244, h: 244, z: 2, dx: 1, dy: 1 },
  { k: "Y", cls: "dot-y", left: -12, top: 223, w: 229, h: 229, z: 1, dx: -1, dy: 1 },
];
const P: Record<K, [number, number]> = { L1: [110, 110], G: [337.86, 102.14], L2: [330, 330], Y: [102.14, 337.86] };
const C0: [number, number] = [220, 220];
const M: Record<K, St> = { L1: L(), G: L(), L2: L(), Y: L() };
const E: Record<K, St> = { L1: L(0, 220, 90), G: L(-236, 0), L2: L(0, 0, -90), Y: L(220, -236) };
const R: Record<K, St> = { L1: L(110, 440, 90, 1, 0), G: L(-126, 118, 0, 0), L2: L(120, 0, -90, 1, 0), Y: L(340, -236, 0, 1, 0) };
const F = { lead: 0.15, pop: 0.55, gap: 0.08, one: 0.7, two: 0.75, hold: 0.45 };
const T = { wheel: 0.75, swap: [0.55, 0.65], flip: [0.5, 0.75] };
const WHEEL = Math.max(T.swap[0] + T.swap[1], T.flip[0] + T.flip[1]);

const rot = ([x, y]: [number, number], [cx, cy]: [number, number], deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c];
};
const GOAL = Object.fromEntries(
  (Object.keys(P) as K[]).map((k) => [k, rot([P[k][0] + E[k].x, P[k][1] + E[k].y], C0, 90)]),
) as Record<K, [number, number]>;
const io = bezier(0.65, 0, 0.35, 1);
const back = bezier(0.34, 1.56, 0.64, 1);
const span = (e: number, a: number, d: number) => clamp01((e - a) / d);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const pop = (e: number) => ({ ...R, G: { ...R.G, s: back(span(e, 0, F.pop)) } });
const one = (e: number) => {
  const t = io(span(e, 0, F.one));
  return { ...R, G: L(-126, lerp(118, 0, t)), L1: L(110, lerp(440, 220, t), 90) };
};
const two = (e: number) => {
  const t = io(span(e, 0, F.two));
  const a = span(e, 0, 0.4 * F.two);
  return { L1: L(lerp(110, 0, t), 220, 90), G: L(lerp(-126, -236, t), 0), L2: L(lerp(120, 0, t), 0, -90, 1, a), Y: L(lerp(340, 220, t), -236, 0, 1, a) };
};
const wheel = (e: number): Record<K, St> => {
  const w = io(span(e, 0, T.wheel));
  const sw = io(span(e, T.swap[0], T.swap[1]));
  const fl = io(span(e, T.flip[0], T.flip[1]));
  const r = 1 - 0.08 * Math.sin(Math.PI * w);
  const at = (k: K, a: number): [number, number] => {
    const [sx, sy] = P[k];
    const [n, l] = rot([sx + E[k].x, sy + E[k].y], C0, 90 * a);
    const [o, d] = GOAL[k];
    return [C0[0] + (n - C0[0]) * r + (sx - o) * a - sx, C0[1] + (l - C0[1]) * r + (sy - d) * a - sy];
  };
  const g = at("G", w);
  const l1 = at("L1", w);
  const y = at("Y", sw);
  const l2 = at("L2", sw);
  const d = Math.sin(Math.PI * sw);
  return { L1: L(l1[0], l1[1], 90 + 90 * w + 180 * fl, r), G: L(g[0], g[1], 0, r), L2: L(l2[0], l2[1], -90 + 90 * w, r * (1 + 0.03 * d)), Y: L(y[0], y[1], 0, r * (1 - 0.18 * d)) };
};

/* Story timeline in seconds: [start, length, frame fn, clip during phase]. */
const t1 = F.lead;
const t2 = t1 + F.pop + F.gap;
const t3 = t2 + F.one + F.gap;
const t4 = t3 + F.two + F.hold;
const END = t4 + WHEEL;
function frameAt(t: number): { s: Record<K, St>; clip: boolean } {
  if (t < t1) return { s: R, clip: false };
  if (t < t2) return { s: pop(Math.min(t - t1, F.pop)), clip: false };
  if (t < t3) return { s: one(Math.min(t - t2, F.one)), clip: t - t2 <= F.one };
  if (t < t4) return { s: two(Math.min(t - t3, F.two)), clip: false };
  if (t < END) return { s: wheel(t - t4), clip: false };
  return { s: M, clip: false };
}

const n = (v: number) => +v.toFixed(3);
const tf = (s: St) => {
  const parts: string[] = [];
  if (s.x) parts.push(`translateX(${n(s.x)}px)`);
  if (s.y) parts.push(`translateY(${n(s.y)}px)`);
  if (s.s !== 1) parts.push(`scale(${n(s.s)})`);
  if (s.r % 360) parts.push(`rotate(${n(s.r)}deg)`);
  return parts.length ? parts.join(" ") : "none";
};

export default function MeetStage() {
  const stage = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const fills = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = useReducedMotion();
  const seen = useInView(stage, { amount: 0.15, once: true });
  const live = useInView(stage, { margin: "24px" });
  const [done, setDone] = useState(false);
  const [parted, setParted] = useState(false);
  useReveal(stage);

  /* --sy-vw feeds the phone-size zoom, like Symmetry's --vw. */
  useEffect(() => {
    const sec = stage.current?.closest("section");
    if (!sec) return;
    const on = () => sec.style.setProperty("--sy-vw", String(window.innerWidth));
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  useEffect(() => {
    const apply = (s: Record<K, St>, clip: boolean) => {
      PIECES.forEach((p, i) => {
        const el = fills.current[i];
        if (!el) return;
        el.style.transform = tf(s[p.k]);
        el.style.opacity = String(s[p.k].o);
      });
      if (mark.current) mark.current.style.clipPath = clip ? "inset(-240px -240px 0 -240px)" : "";
    };
    if (reduce) {
      apply(M, false);
      return;
    }
    if (!seen) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = (now - t0) / 1000;
      const f = frameAt(t);
      apply(f.s, f.clip);
      if (t < END) raf = requestAnimationFrame(tick);
      else setDone(true);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, reduce]);

  return (
    <div
      ref={stage}
      className="sy-meet-stage"
      aria-hidden="true"
      data-parted={parted ? "" : undefined}
      data-breathe={done && live && !reduce ? "" : undefined}
      onPointerEnter={(e) => (done || reduce) && e.pointerType !== "touch" && setParted(true)}
      onPointerLeave={() => setParted(false)}
    >
      <div ref={mark} className="sy-meet-mark">
        {PIECES.map((p, i) => (
          <div
            key={p.k}
            className="sy-meet-piece"
            style={{ left: p.left, top: p.top, width: p.w, height: p.h, zIndex: p.z, "--dx": p.dx, "--dy": p.dy, "--i": i } as CSSProperties}
          >
            <div
              ref={(el) => {
                fills.current[i] = el;
              }}
              className="sy-meet-fill"
              style={{ transformOrigin: `${n(P[p.k][0] - p.left)}px ${n(P[p.k][1] - p.top)}px`, transform: tf(R[p.k]), opacity: R[p.k].o }}
            >
              <div className="sy-meet-fill sy-meet-breath">
                <div className={`sy-meet-shape sy-meet-${p.cls}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
