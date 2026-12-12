"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Glyph } from "../icons";
import { MARK_PARTS, MARK_STROKE } from "./meetMark";
import { bezier, clamp01, useInView, useReducedMotion, useReveal } from "./meetReveal";
import {
  BUBBLES,
  CE,
  CF,
  HUES,
  KEYS,
  ORDER,
  SLIDE,
  STILL,
  TILES,
  WIRES,
  gridPath,
  iso,
  markOffset,
  markTransform,
  mat,
  matCss,
  phoneAt,
  phoneHold,
  rr,
  type Hue,
  type Key,
} from "./everyGeo";

type Source = { label: string; chip: string };

const GLYPH: Record<Key, string> = { meet: "receipt", asana: "store", calendar: "doc", gmail: "bank", slot: "people", slack: "box", outlook: "shield" };
const SOURCE: Record<Key, number> = Object.fromEntries(KEYS.map((k, i) => [k, i])) as Record<Key, number>;

/* Loop timing (Symmetry e1): one source every 2.77 s. */
const L = { first: 1.7, draw: 0.6, arrive: 0.45, slide: 0.5, distance: 10, hold: 1.4, out: 0.3, gap: 0.12 };
const STEP = L.arrive + L.slide + L.hold + L.out + L.gap;
const FADE_AT = L.arrive + L.slide + L.hold;
const house = bezier(0.16, 1, 0.3, 1);
const easeIn = bezier(0.42, 0, 1, 1);
const ENTER = { grid: 0.2, sym: 0.35, symGlow: 0.72, leaves: 0.66, tiles: 0.6, tileStep: 0.1, glowAfter: 0.36 };

function stateAt(k: Key, T: number) {
  const idx = ORDER.indexOf(k);
  const s0 = L.first + idx * STEP;
  if (T < s0) return { draw: 0, wire: 1, op: 0, off: 0 };
  const n = Math.floor((T - s0) / (ORDER.length * STEP));
  const u = T - (s0 + n * ORDER.length * STEP);
  const draw = house(clamp01(u / L.draw));
  const fade = u < FADE_AT ? 1 : 1 - easeIn(clamp01((u - FADE_AT) / L.out));
  if (u < L.arrive) return { draw, wire: fade, op: 0, off: 0 };
  if (u < L.arrive + L.slide) {
    const p = house((u - L.arrive) / L.slide);
    return { draw, wire: fade, op: p, off: L.distance * (1 - p) };
  }
  return { draw, wire: fade, op: fade, off: 0 };
}

/* ---------- Centre tile (shared by both scenes) ---------- */

const LEAVES = MARK_PARTS.map((p) => {
  const [x, y] = markOffset(p.c[0], p.c[1]);
  return { d: p.d, x: +(0.6 * x).toFixed(2), y: +(0.6 * y).toFixed(2) };
});
const CM = mat(CE, CF);

function SymTile({ id }: { id: string }) {
  return (
    <>
      <defs>
        <filter id={`${id}-i`} x="500" y="290" width="300" height="220" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="10" />
          <feGaussianBlur stdDeviation="1" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.04 0" />
        </filter>
        <clipPath id={`${id}-c`}>
          <rect width="144" height="144" rx="16" transform={CM} />
        </clipPath>
        <clipPath id={`${id}-lc`}>
          <rect x="24" y="24" width="96" height="96" transform={CM} />
        </clipPath>
        <filter id={`${id}-l`} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feOffset in="SourceAlpha" dy="4" />
          <feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.423529 0 0 0 0 0.745098 0 0 0 0 0.894118 0 0 0 0.5 0" />
          <feBlend mode="normal" in2="SourceGraphic" />
        </filter>
      </defs>
      <g className="sy-every-symglow">
        <path transform={CM} fillRule="evenodd" fill="#6CBEE4" fillOpacity="0.1" d={rr(-9, -9, 162, 162, 25) + rr(-4, -4, 152, 152, 20)} />
      </g>
      <g transform="translate(0 8)">
        <path transform={CM} fill="var(--sy-slab)" d={rr(-4, -4, 152, 152, 20)} />
      </g>
      <rect width="144" height="144" rx="16" transform={CM} fill="#6CBEE4" />
      <g clipPath={`url(#${id}-c)`}>
        <g filter={`url(#${id}-i)`}>
          <rect width="144" height="144" rx="16" transform={CM} fill="#6CBEE4" />
          <rect x="-2" y="-2" width="148" height="148" rx="18" transform={CM} stroke="var(--sy-rim)" strokeWidth="4" />
        </g>
      </g>
      <rect x="-2" y="-2" width="148" height="148" rx="18" transform={CM} stroke="var(--sy-rim)" strokeWidth="4" />
      <g clipPath={`url(#${id}-lc)`}>
        {LEAVES.map((l, i) => (
          <g key={i} className="sy-every-leaf" style={{ "--lx": `${l.x}px`, "--ly": `${l.y}px`, "--li": i } as CSSProperties}>
            <g filter={`url(#${id}-l)`}>
              <path d={l.d} transform={markTransform} stroke="#fff" strokeWidth={MARK_STROKE} />
            </g>
          </g>
        ))}
      </g>
    </>
  );
}

function TileArt({ k, hue }: { k: Key; hue: Hue }) {
  const { e, f } = TILES[k];
  const h = HUES[hue];
  return (
    <>
      <path className="sy-every-glow" transform={mat(e, f)} fillRule="evenodd" fill={h.glow} fillOpacity="0.3" d={rr(-5, -5, 82, 82, 13) + rr(-2, -2, 76, 76, 10)} />
      <rect width="72" height="72" rx="8" transform={mat(e, f)} fill={h.tint} fillOpacity="0.2" />
      <rect x="-1" y="-1" width="74" height="74" rx="9" transform={mat(e, f)} stroke="var(--sy-rim)" strokeWidth="2" />
      <g transform={`${mat(e, f)} translate(18 18)`}>
        <Glyph name={GLYPH[k]} size={36} color={h.ink} />
      </g>
    </>
  );
}

const outline = (k: Key) => {
  const { e, f } = TILES[k];
  return [iso(e, f, -5, -5), iso(e, f, 77, -5), iso(e, f, 77, 77), iso(e, f, -5, 77)].map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
};

/* ---------- Desktop / tablet scene ---------- */

function Scene({ sources }: { sources: Source[] }) {
  const root = useRef<HTMLDivElement>(null);
  const cue = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wires = useRef<Partial<Record<Key, SVGPathElement | null>>>({});
  const bubs = useRef<Partial<Record<Key, HTMLDivElement | null>>>({});
  const reduce = useReducedMotion();
  const gridOn = useInView(root, { amount: 0.15, once: true });
  const cueOn = useInView(cue, { amount: 0.5, once: true });
  const near = useInView(root, { amount: 0 });
  const [visible, setVisible] = useState(true);
  const show = cueOn || reduce;
  const loop = cueOn && !reduce;

  useEffect(() => {
    const on = () => setVisible(document.visibilityState !== "hidden");
    on();
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, []);

  /* Wire draw + bubble loop, as a pure function of a pausable clock. */
  const clock = useRef({ base: 0, since: 0, running: false });
  useEffect(() => {
    if (!loop) return;
    const c = clock.current;
    const run = near && visible;
    if (run && !c.running) {
      c.running = true;
      c.since = performance.now();
    } else if (!run && c.running) {
      c.base += (performance.now() - c.since) / 1000;
      c.running = false;
    }
    if (!run) return;
    let raf = 0;
    const tick = (now: number) => {
      const T = c.base + (now - c.since) / 1000;
      for (const k of KEYS) {
        const s = stateAt(k, T);
        const w = wires.current[k];
        if (w) {
          w.style.strokeDashoffset = String(1 - s.draw);
          w.style.opacity = String(s.wire);
        }
        const b = bubs.current[k];
        if (b) {
          const [dx, dy] = SLIDE[k];
          b.style.opacity = String(s.op);
          b.style.transform = s.off ? `translate(${(dx * s.off).toFixed(3)}px, ${(dy * s.off).toFixed(3)}px)` : "none";
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [loop, near, visible]);

  /* Scroll parallax: ±16px over the section's pass, sprung (desktop pointers only). */
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767.98px), (hover: none)");
    if (reduce) return;
    let raf = 0;
    let y = 0;
    let v = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const el = root.current;
      const st = stage.current;
      if (el && st) {
        let target = 0;
        if (!mq.matches) {
          const r = el.getBoundingClientRect();
          const vh = window.innerHeight;
          const p = clamp01((vh - r.top) / (vh + r.height));
          target = 16 * (1 - 2 * p);
        }
        const steps = 4;
        for (let i = 0; i < steps; i++) {
          const h = dt / steps;
          const a = (-500 * (y - target) - 34 * v) / 0.5;
          v += a * h;
          y += v * h;
        }
        st.style.transform = `translateY(${Math.round(y)}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    if (near) raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [near, reduce]);

  const mode = reduce ? "still" : "loop";
  return (
    <div ref={root} className="sy-every-dia" aria-hidden="true" data-mode={mode} data-show={show ? "" : undefined} data-grid={gridOn || show ? "" : undefined}>
      <div ref={cue} className="sy-every-cue" />
      <div ref={stage} className="sy-every-stage">
        <div className="sy-every-grid">
          <svg width="1300" height="600" viewBox="0 0 1300 600" fill="none">
            <path d={gridPath()} stroke="var(--sy-gridline)" strokeWidth="1" />
          </svg>
        </div>
        <svg className="sy-every-svg" width="1300" height="709" viewBox="0 0 1300 709" fill="none">
          {KEYS.map((k) => (
            <path
              key={k}
              ref={(el) => {
                wires.current[k] = el;
              }}
              className="sy-every-wire"
              data-extra={STILL.includes(k) ? undefined : ""}
              d={WIRES[k]}
              stroke={HUES[TILES[k].hue].tint}
              pathLength={1}
            />
          ))}
          {KEYS.map((k, i) => (
            <g key={k} className="sy-every-tile" style={{ "--d": `${(ENTER.tiles + i * ENTER.tileStep).toFixed(2)}s` } as CSSProperties}>
              <polygon className="sy-every-hit" points={outline(k)} />
              <g className="sy-every-lift">
                <TileArt k={k} hue={TILES[k].hue} />
              </g>
            </g>
          ))}
        </svg>
        <div className="sy-every-bubbles">
          {KEYS.map((k) => {
            const b = BUBBLES[k];
            return (
              <div
                key={k}
                ref={(el) => {
                  bubs.current[k] = el;
                }}
                className="sy-every-bub"
                data-file={STILL.includes(k) ? "" : undefined}
              >
                <div className="sy-every-plane" style={{ transform: matCss(b.e, b.f) }}>
                  <span className="sy-every-pill" style={{ left: b.x, top: b.y, translate: `${-100 * b.align}% 0` }}>
                    {sources[SOURCE[k]]?.chip}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <svg className="sy-every-svg sy-every-symsvg" width="1300" height="709" viewBox="0 0 1300 709" fill="none">
          <g className="sy-every-sym">
            <polygon className="sy-every-hit" points={[iso(CE, CF, -9, -9), iso(CE, CF, 153, -9), iso(CE, CF, 153, 153), iso(CE, CF, -9, 153)].map((p) => p.join(",")).join(" ")} />
            <g className="sy-every-lift">
              <SymTile id="sy-every-d" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}

/* ---------- Phone scene (Symmetry's Phone diagram, ≤767px) ---------- */

const GROUPS: { tools: number[]; at: [number, number]; wire: [number, number][]; hold: [number, number] }[] = [
  { tools: [0, 6], at: [-100, 50], wire: [[-50, 75], [0, 75]], hold: phoneHold([-10, 93]) },
  { tools: [1], at: [0, -100], wire: [[25, -50], [25, 0]], hold: phoneHold([-55, -49]) },
  { tools: [2, 4], at: [100, -100], wire: [[100, -75], [75, -75], [75, 0]], hold: phoneHold([-30, -66]) },
  { tools: [3], at: [150, 0], wire: [[150, 25], [100, 25]], hold: phoneHold([-15, -76]) },
  { tools: [5], at: [50, 150], wire: [[75, 150], [75, 100]], hold: phoneHold([40, 60]) },
];
const GRID_T = Array.from({ length: 15 }, (_, t) => (t - 6) * 50);
const TU = 50 / 72;
const HUE_OF = (i: number): Hue => TILES[KEYS[i]].hue;

function Phone({ sources }: { sources: Source[] }) {
  const root = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [a, setA] = useState(0);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const run = on && !reduce;
  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => setA((v) => v + 1), 3200);
    return () => window.clearInterval(id);
  }, [run]);

  const h = GROUPS.length;
  const d = a % h;
  const c = Math.floor(a / h);
  const tool = (e: number) => {
    const t = GROUPS[e].tools;
    return t[(e < d ? c + 1 : c) % t.length];
  };
  const m = GROUPS[d];
  const p = tool(d);
  const f: [number, number] = [m.at[0] + 25, m.at[1] + 25];
  const plane = { left: 147, top: 172, transform: matCss(0, 0) };

  return (
    <div ref={root} className="sy-every-ph" data-run={run ? "" : undefined} style={{ "--turn": "3.2s" } as CSSProperties} aria-hidden="true">
      <div className="sy-every-ph-stage">
        <div className="sy-every-ph-floor">
          <div className="sy-every-ph-plane" style={plane}>
            <svg className="sy-every-ph-grid" width="1" height="1">
              {GRID_T.map((e) => (
                <g key={e}>
                  <line x1={e} y1={GRID_T[0]} x2={e} y2={GRID_T[GRID_T.length - 1]} />
                  <line x1={GRID_T[0]} y1={e} x2={GRID_T[GRID_T.length - 1]} y2={e} />
                </g>
              ))}
            </svg>
          </div>
        </div>
        <div className="sy-every-ph-plane" style={plane}>
          <svg className="sy-every-ph-wires" width="1" height="1">
            {GROUPS.map((g, i) => (
              <path key={i} className="sy-every-ph-wire" data-hue={HUE_OF(tool(i))} d={`M ${g.wire.map((w) => w.join(" ")).join(" L ")}`} />
            ))}
            <path key={`w${a}`} className="sy-every-ph-live" data-hue={HUE_OF(p)} d={`M ${m.wire.map((w) => w.join(" ")).join(" L ")}`} pathLength={1} />
          </svg>
        </div>
        {GROUPS.map((g, i) => {
          const ti = tool(i);
          const hue = HUE_OF(ti);
          const [l, t] = phoneAt(g.at[0], g.at[1]);
          const hh = HUES[hue];
          return (
            <div key={i} className="sy-every-ph-tile" data-on={i === d ? "" : undefined} style={{ left: l, top: t }}>
              <span key={hue} className="sy-every-ph-art">
                <svg className="sy-every-ph-glow" width="1" height="1">
                  <path transform={`scale(${TU}) ${mat(0, 0)}`} fillRule="evenodd" fill={hh.glow} fillOpacity="0.3" d={rr(-5, -5, 82, 82, 13) + rr(-2, -2, 76, 76, 10)} />
                </svg>
                <svg className="sy-every-ph-body" width="1" height="1">
                  <g transform={`scale(${TU}) ${mat(0, 0)}`}>
                    <rect width="72" height="72" rx="8" fill={hh.tint} fillOpacity="0.2" />
                    <rect x="-1" y="-1" width="74" height="74" rx="9" stroke="var(--sy-rim)" strokeWidth="2" fill="none" />
                  </g>
                </svg>
              </span>
              <span className="sy-every-ph-face" style={{ transform: plane.transform, width: 50, height: 50 }}>
                <span key={ti} className="sy-every-ph-logo">
                  <Glyph name={GLYPH[KEYS[ti]]} size={25} color={hh.ink} />
                </span>
              </span>
            </div>
          );
        })}
        <div key={`sym${a}`} className="sy-every-ph-slab" style={{ left: 147, top: 172 }}>
          <svg width="1" height="1" fill="none">
            <g transform={`scale(${100 / 144}) translate(${-CE} ${-CF})`}>
              <SymTile id="sy-every-p" />
            </g>
          </svg>
        </div>
        <div className="sy-every-ph-plane" style={plane}>
          <div
            key={`p${a}`}
            className="sy-every-ph-travel"
            style={{ "--x0": `${f[0]}px`, "--y0": `${f[1]}px`, "--x1": `${m.hold[0]}px`, "--y1": `${m.hold[1]}px`, "--x2": "50px", "--y2": "50px" } as CSSProperties}
          >
            <span className="sy-every-ph-shadow" />
            <span className="sy-every-ph-pill">{sources[p]?.chip}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EveryDiagram({ sources }: { sources: Source[] }) {
  const probe = useRef<HTMLSpanElement>(null);
  useReveal(probe);
  useEffect(() => {
    const sec = probe.current?.closest("section");
    if (!sec) return;
    const on = () => sec.style.setProperty("--sy-vw", String(window.innerWidth));
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return (
    <>
      <span ref={probe} hidden />
      <Scene sources={sources} />
      <Phone sources={sources} />
    </>
  );
}
