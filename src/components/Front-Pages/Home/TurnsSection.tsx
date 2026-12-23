"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import "./turns.css";

/* "Cystence turns your problems... into solutions." A tall dark block with a sticky viewport.
   As the page scrolls, a halftone pipe grows out of the highlighted word, lights the four
   process cards one by one, then four pipes run down and merge into the closing line, and a
   particle swirl rises below it. The cards and text are DOM on a fixed-size stage that is scaled
   and panned; clouds, pipes and particles are drawn on one canvas as square halftone dots
   (a low-res buffer scaled up without smoothing, with a grid of 1px gaps painted over it).
   The draw loop only runs while the section is on screen. */

type Card = { t: string; s: string[] };
type T = {
  a: string; b: string; word: string;
  revPre: string; revWord: string; revPost: string;
  cards: Card[];
};

type Box = { l: number; t: number; w: number; h: number };
type Geo = {
  mobile: boolean; W: number; H: number; vh: number;
  headTop: number; size: number; rev: number;
  cards: Box[]; cardSize: number; pad: string; gap: [number, number];
  // timeline, as fractions of the scroll through the section
  a: [number, number]; chain: [number, number]; down: [number, number]; revOn: number;
};

const DESK: Geo = {
  mobile: false, W: 1000, H: 1130, vh: 330, headTop: 95, size: 44, rev: 830,
  cards: [0, 1, 2, 3].map((i) => ({ l: 110 + 200.5 * i, t: 400, w: 179, h: 122 })),
  cardSize: 16, pad: "13px", gap: [9, 9],
  a: [0.04, 0.355], chain: [0.36, 0.45], down: [0.47, 0.67], revOn: 0.68,
};
const MOB: Geo = {
  mobile: true, W: 390, H: 1070, vh: 340, headTop: 92, size: 36, rev: 870,
  cards: [0, 1, 2, 3].map((i) => ({ l: 36, t: 250 + 136 * i, w: 318, h: 82 })),
  cardSize: 19, pad: "12px 14px", gap: [8, 6],
  a: [0.04, 0.3], chain: [0.3, 0.51], down: [0.52, 0.66], revOn: 0.68,
};

// scene background per theme: white in light mode, near-black in dark mode (html.cy-dark)
const BG: [number, number, number] = [0, 0, 0]; // pure black in dark mode
const BG_LIGHT: [number, number, number] = [255, 255, 255];
const CELL = 4; // halftone cell, CSS px
const R = 16; // pipe corner radius, stage px
const MOUSE_R = 140; // how far the pointer pushes particles, screen px

type Pt = [number, number];

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a), 0, 1);
const dist = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const plen = (pts: Pt[]) => pts.reduce((s, p, i) => (i ? s + dist(pts[i - 1], p) : 0), 0);

/* value noise, smooth-interpolated, from an integer hash */
function hash(x: number, y: number) {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function vnoise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x: number, y: number) => vnoise(x, y) * 0.65 + vnoise(x * 2.1 + 7.3, y * 2.1 - 3.1) * 0.35;

/* The pipes in stage coordinates. `start` is where the first pipe leaves the heading, just past
   the ellipsis on its line, given in LTR terms; with `mirror` (RTL) every point is flipped. */
function buildPaths(g: Geo, start: Pt, mirror: boolean) {
  const m = (p: Pt): Pt => (mirror ? [g.W - p[0], p[1]] : p);
  const c = g.cards;
  let A: Pt[], chain: Pt[][], down: Pt[][];
  if (!g.mobile) {
    const y = c[0].t + c[0].h / 2;
    const right = clamp(Math.max(920, start[0] + 48), 0, g.W - 14);
    A = [start, [right, start[1]], [right, 225], [70, 225], [70, y], [c[0].l, y]];
    chain = [0, 1, 2].map((i) => [[c[i].l + c[i].w, y], [c[i + 1].l, y]] as Pt[]);
    const bend = [690, 650, 650, 690], xs = [-21, -7, 7, 21];
    down = c.map((b, i) => {
      const x = b.l + b.w / 2, tx = g.W / 2 + xs[i];
      return [[x, b.t + b.h], [x, bend[i]], [tx, bend[i]], [tx, g.rev - 25]] as Pt[];
    });
  } else {
    const cx = g.W / 2, right = clamp(Math.max(372, start[0] + 30), 0, g.W - 8);
    A = [start, [right, start[1]], [right, 196], [cx, 196], [cx, c[0].t]];
    chain = [0, 1, 2].map((i) => [[cx, c[i].t + c[i].h], [cx, c[i + 1].t]] as Pt[]);
    down = [[[cx, c[3].t + c[3].h], [cx, g.rev - 22]]];
  }
  // RTL: everything was built as if LTR (start given mirrored too), so mirror every point
  return { A: A.map(m), chain: chain.map((s) => s.map(m)), down: down.map((s) => s.map(m)) };
}

/* Stroke the first `len` stage px of a polyline with rounded corners; returns the head point and
   direction so a bright "packet" can be drawn just ahead of it. */
function strokePart(ctx: CanvasRenderingContext2D, pts: Pt[], len: number) {
  if (len <= 0) return null;
  const t: Pt[] = [pts[0]];
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const d = dist(pts[i - 1], pts[i]);
    if (acc + d >= len) {
      const k = (len - acc) / d;
      t.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k]);
      break;
    }
    t.push(pts[i]);
    acc += d;
  }
  ctx.beginPath();
  ctx.moveTo(t[0][0], t[0][1]);
  for (let i = 1; i < t.length - 1; i++) {
    const r = Math.min(R, dist(t[i - 1], t[i]) / 2, dist(t[i], t[i + 1]) / 2);
    ctx.arcTo(t[i][0], t[i][1], t[i + 1][0], t[i + 1][1], r);
  }
  const e = t[t.length - 1], p = t[t.length - 2];
  ctx.lineTo(e[0], e[1]);
  ctx.stroke();
  const d = dist(p, e) || 1;
  return { x: e[0], y: e[1], dx: (e[0] - p[0]) / d, dy: (e[1] - p[1]) / d };
}

export default function TurnsSection({ dict, lang }: { dict: { home: { turns: T } }; lang?: string }) {
  const t = dict.home.turns;
  const rtl = lang === "ar" || lang === "ur";
  const [mobile, setMobile] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const hlRef = useRef<HTMLSpanElement>(null);
  const dotsRef = useRef<HTMLSpanElement>(null);
  const revRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const mq = matchMedia("(max-width: 767.98px)");
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current!, sticky = stickyRef.current!, cv = canvasRef.current!, stage = stageRef.current!;
    const ctx = cv.getContext("2d")!;
    const low = document.createElement("canvas");
    const lctx = low.getContext("2d")!;
    const g = mobile ? MOB : DESK;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    let dark = root.classList.contains("cy-dark");
    const base = () => (dark ? BG : BG_LIGHT);
    // 1px gaps between the dots, in the background colour
    const makeGrid = () => {
      const c = CELL * dpr, pc = document.createElement("canvas");
      pc.width = pc.height = c;
      const p = pc.getContext("2d")!;
      p.fillStyle = `rgb(${base().join(",")})`;
      p.fillRect(c - dpr, 0, dpr, c);
      p.fillRect(0, c - dpr, c, dpr);
      grid = ctx.createPattern(pc, "repeat");
    };

    let vw = 0, vh = 0, dpr = 1, s = 1, ox = 0, cw = 0, ch = 0;
    let img: ImageData | null = null, trail = new Float32Array(0), grid: CanvasPattern | null = null;
    let paths = buildPaths(g, [g.W * 0.8, g.headTop], rtl);
    let lens = { A: 1, chain: [1, 1, 1], down: [1, 1, 1, 1] };

    // particles of the swirl under the closing line, in screen px
    const NP = g.mobile ? 800 : 2200;
    const px = new Float32Array(NP), py = new Float32Array(NP), life = new Float32Array(NP);
    // velocity from the burst and the pointer, and where each particle sat when the burst hit
    const vx = new Float32Array(NP), vy = new Float32Array(NP), hx = new Float32Array(NP), hy = new Float32Array(NP);
    // burst: near the end of the scroll the swirl blows apart, then springs back into the same shape.
    // burstAt is the time it fired (-1 = idle); it re-arms once the reader scrolls back up.
    const BURST_AT = 0.9, BURST_REARM = 0.8, BLOW = 0.75, REFORM = 1.6;
    let burstAt = -1, armed = true;
    // pointer over the scene, in screen px (relative to the sticky viewport); null when away
    let mouse: { x: number; y: number } | null = null;
    let swirl = { cx: 0, cy: 0, rx: 1, ry: 1, top: 0 };
    const respawn = (i: number) => {
      for (let k = 0; k < 8; k++) {
        const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random());
        const x = swirl.cx + Math.cos(a) * r * swirl.rx, y = swirl.cy + Math.sin(a) * r * swirl.ry;
        if (y > swirl.top && y < vh) { px[i] = x; py[i] = y; break; }
      }
      life[i] = 60 + Math.random() * 140;
    };

    const measure = () => {
      // where the first pipe starts: right after the ellipsis (left of it in RTL), on its line
      const st = stage.getBoundingClientRect(), r = dotsRef.current!.getBoundingClientRect();
      const k = st.width / g.W || 1;
      const y = (r.top + r.height / 2 - st.top) / k;
      const x = rtl ? (r.left - st.left) / k - 10 : (r.right - st.left) / k + 10;
      const start: Pt = rtl ? [g.W - x, y] : [x, y];
      paths = buildPaths(g, start, rtl);
      lens = { A: plen(paths.A), chain: paths.chain.map(plen), down: paths.down.map(plen) };
    };

    const resize = () => {
      wrap.style.setProperty("--tf-vw", `${document.documentElement.clientWidth}px`);
      vw = sticky.clientWidth; vh = sticky.clientHeight;
      // the scene can have no size yet (hidden, or not laid out); the ResizeObserver calls this
      // again once it does, and frame() skips drawing while img is null
      if (vw < 1 || vh < 1) { img = null; return; }
      dpr = Math.min(2, window.devicePixelRatio || 1);
      s = g.mobile ? Math.min(1.15, vw / g.W) : Math.min(1.25, (vw - 96) / g.W);
      ox = (vw - g.W * s) / 2;
      cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr);
      cw = Math.ceil(vw / CELL); ch = Math.ceil(vh / CELL);
      low.width = cw; low.height = ch;
      img = lctx.createImageData(cw, ch);
      trail = new Float32Array(cw * ch);
      makeGrid();
      stage.style.transform = `translate3d(${ox}px,0,0) scale(${s})`;
      measure();
      swirl = {
        // as wide as the screen (a little past it, so the swirl reaches the edges)
        cx: ox + (g.W / 2) * s, cy: 0, rx: vw * 0.62, ry: (g.mobile ? 260 : 330) * s, top: 0,
      };
      for (let i = 0; i < NP; i++) life[i] = 0;
    };

    let progress = 0, last = -1, time = 0, raf = 0, visible = false;

    const frame = (now: number) => {
      raf = 0;
      if (!img || !grid) return;
      time = reduce ? 0 : now / 1000;
      const rect = wrap.getBoundingClientRect();
      progress = clamp(-rect.top / Math.max(1, rect.height - vh), 0, 1);
      const p = progress;

      // what is lit
      const fa = seg(p, g.a[0], g.a[1]);
      const n = paths.chain.length, cSpan = (g.chain[1] - g.chain[0]) / (n + 1);
      const fc = paths.chain.map((_, i) => seg(p, g.chain[0] + cSpan * (i + 0.5), g.chain[0] + cSpan * (i + 1.4)));
      const cardOn = g.cards.map((_, i) => (i === 0 ? fa >= 1 : fc[i - 1] >= 1));
      const fd = seg(p, g.down[0], g.down[1]);
      hlRef.current!.dataset.on = p >= g.a[0] - 0.01 ? "1" : "0";
      cardOn.forEach((on, i) => { const el = cardRefs.current[i]; if (el) el.dataset.on = on ? "1" : "0"; });
      revRef.current!.dataset.on = p >= g.revOn ? "1" : "0";
      if (railRef.current) railRef.current.style.transform = `translateY(${(p * 102).toFixed(1)}px)`;

      // camera: keep the growing end of the pipe about 40% down the screen
      let headY: number = paths.A[0][1];
      if (fa < 1) {
        let acc = 0, L = lens.A * fa;
        for (let i = 1; i < paths.A.length; i++) {
          const d = dist(paths.A[i - 1], paths.A[i]);
          if (acc + d >= L) { headY = paths.A[i - 1][1] + (paths.A[i][1] - paths.A[i - 1][1]) * ((L - acc) / d); break; }
          acc += d;
        }
      } else if (!g.mobile || fd <= 0) {
        headY = g.mobile ? (() => {
          const k = fc.findIndex((f) => f < 1);
          if (k < 0) return g.cards[3].t + g.cards[3].h;
          return paths.chain[k][0][1] + (paths.chain[k][1][1] - paths.chain[k][0][1]) * fc[k];
        })() : g.cards[0].t + g.cards[0].h / 2;
        if (!g.mobile && fd > 0) headY += (g.rev - (g.cards[0].t + g.cards[0].h / 2)) * fd;
      } else headY = g.cards[3].t + g.cards[3].h + (g.rev - g.cards[3].t - g.cards[3].h) * fd;
      if (p >= g.down[1]) headY = g.H;
      const maxPan = Math.max(0, g.H * s - vh);
      const ty = clamp(vh * 0.4 - headY * s, -maxPan, 0);
      stage.style.transform = `translate3d(${ox}px,${ty.toFixed(1)}px,0) scale(${s})`;

      // ---- background clouds + particle trails into the low-res buffer ----
      // dark mode lifts the dots out of the dark background; light mode darkens them on white
      const bg = base(), sign = dark ? 1 : -1, cloudAmp = dark ? 12 : 16, trailAmp = dark ? 190 : 120;
      const d = img.data, drift = time * 0.035, par = (-ty / CELL) * 0.35;
      const fp = seg(p, g.down[1] - 0.04, g.revOn + 0.08);
      swirl.top = ty + (g.rev + 34) * s;
      swirl.cy = swirl.top + swirl.ry * 0.95;
      if (p < BURST_REARM) armed = true;
      if (armed && p >= BURST_AT && fp > 0 && !reduce) {
        armed = false; burstAt = time;
        for (let i = 0; i < NP; i++) {
          if (life[i] <= 0) respawn(i);
          hx[i] = px[i]; hy[i] = py[i];
          // blow outward from the centre of the swirl, faster for particles nearer the middle
          const dx = px[i] - swirl.cx, dy = py[i] - swirl.cy, l = Math.hypot(dx, dy) || 1;
          const f = 9 + Math.random() * 14;
          vx[i] = (dx / l) * f + (Math.random() - 0.5) * 4; vy[i] = (dy / l) * f + (Math.random() - 0.5) * 4;
        }
      }
      const bt = burstAt < 0 ? -1 : time - burstAt;
      if (bt > BLOW + REFORM) burstAt = -1;
      if (fp > 0) {
        for (let i = 0; i < trail.length; i++) trail[i] *= 0.9;
        for (let i = 0; i < NP; i++) {
          if (bt >= 0) {
            if (bt < BLOW) {
              // flying apart, slowing down
              vx[i] *= 0.93; vy[i] *= 0.93;
            } else {
              // reform: a spring that tightens as the phase runs, so every particle lands home
              const k = 0.04 + 0.2 * Math.min(1, (bt - BLOW) / REFORM);
              vx[i] = (vx[i] + (hx[i] - px[i]) * k) * 0.72; vy[i] = (vy[i] + (hy[i] - py[i]) * k) * 0.72;
            }
            px[i] += vx[i]; py[i] += vy[i];
          } else {
            if (life[i] <= 0) respawn(i);
            const a = fbm(px[i] * 0.006 + time * 0.05, py[i] * 0.006 - time * 0.03) * Math.PI * 4;
            px[i] += Math.cos(a) * 0.9 + vx[i]; py[i] += Math.sin(a) * 0.9 + vy[i]; life[i]--;
            vx[i] *= 0.9; vy[i] *= 0.9;
          }
          // the pointer pushes nearby particles away with a slight swirl
          if (mouse) {
            const dx = px[i] - mouse.x, dy = py[i] - mouse.y, d2 = dx * dx + dy * dy;
            if (d2 < MOUSE_R * MOUSE_R && d2 > 0.01) {
              const d = Math.sqrt(d2), f = (1 - d / MOUSE_R) * 3.4;
              vx[i] += (dx / d) * f - (dy / d) * f * 0.5; vy[i] += (dy / d) * f + (dx / d) * f * 0.5;
            }
          }
          const ex = (px[i] - swirl.cx) / swirl.rx, ey = (py[i] - swirl.cy) / swirl.ry;
          if (bt < 0 && (py[i] < swirl.top || ex * ex + ey * ey > 1)) { life[i] = 0; vx[i] = vy[i] = 0; continue; }
          const ci = (py[i] / CELL) | 0, cj = (px[i] / CELL) | 0;
          if (ci >= 0 && ci < ch && cj >= 0 && cj < cw) trail[ci * cw + cj] = Math.min(1, trail[ci * cw + cj] + 0.45);
        }
      }
      for (let y = 0; y < ch; y++) {
        for (let x = 0; x < cw; x++) {
          const nv = fbm(x * 0.022 + drift, (y + par) * 0.03 - drift * 0.4);
          let v = clamp((nv - 0.5) / 0.22, 0, 1) * cloudAmp;
          const tr = trail[y * cw + x];
          if (tr > 0.25) v += tr * trailAmp * fp;
          const o = (y * cw + x) * 4;
          d[o] = bg[0] + sign * v; d[o + 1] = bg[1] + sign * v; d[o + 2] = bg[2] + sign * v; d[o + 3] = 255;
        }
      }
      lctx.putImageData(img, 0, 0);

      // ---- pipes ----
      lctx.save();
      lctx.setTransform(s / CELL, 0, 0, s / CELL, ox / CELL, ty / CELL);
      lctx.globalCompositeOperation = dark ? "lighter" : "source-over";
      lctx.lineCap = "butt";
      lctx.lineJoin = "round";
      const heads: { x: number; y: number; dx: number; dy: number }[] = [];
      const pass = (w: number, col: string, keep: boolean) => {
        lctx.lineWidth = w / s;
        lctx.strokeStyle = col;
        const h1 = strokePart(lctx, paths.A, lens.A * fa);
        if (keep && h1 && fa < 1) heads.push(h1);
        paths.chain.forEach((pts, i) => { const h = strokePart(lctx, pts, lens.chain[i] * fc[i]); if (keep && h && fc[i] < 1) heads.push(h); });
        paths.down.forEach((pts, i) => { const h = strokePart(lctx, pts, lens.down[i] * fd); if (keep && h && fd < 1) heads.push(h); });
      };
      pass(12, dark ? "rgba(230,244,234,0.42)" : "rgba(31,35,38,0.3)", false);
      pass(5, dark ? "rgba(244,251,246,0.55)" : "rgba(31,35,38,0.5)", true);
      lctx.fillStyle = dark ? "#fff" : "#1f2326";
      const hs = 6 / s;
      heads.forEach((h) => lctx.fillRect(h.x + h.dx * (10 / s) - hs / 2, h.y + h.dy * (10 / s) - hs / 2, hs, hs));
      lctx.restore();

      // ---- up-scale without smoothing, then cut the dot gaps ----
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(low, 0, 0, cw * CELL * dpr, ch * CELL * dpr);
      ctx.fillStyle = grid;
      ctx.fillRect(0, 0, cv.width, cv.height);

      if (visible && (!reduce || p !== last)) raf = requestAnimationFrame(frame);
      last = p;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

    resize();
    kick();
    const ro = new ResizeObserver(() => { resize(); kick(); });
    ro.observe(sticky);
    window.addEventListener("resize", resize);
    document.fonts?.ready.then(() => { measure(); kick(); });
    // follow the theme toggle
    const themeMo = new MutationObserver(() => {
      const d = root.classList.contains("cy-dark");
      if (d !== dark) { dark = d; makeGrid(); kick(); }
    });
    themeMo.observe(root, { attributes: true, attributeFilter: ["class"] });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); });
    io.observe(wrap);
    const onScroll = () => kick();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onMove = (e: PointerEvent) => {
      const r = sticky.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
      kick();
    };
    const onLeave = () => { mouse = null; };
    sticky.addEventListener("pointermove", onMove, { passive: true });
    sticky.addEventListener("pointerleave", onLeave);
    return () => {
      sticky.removeEventListener("pointermove", onMove);
      sticky.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); themeMo.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, [mobile, rtl]);

  const g = mobile ? MOB : DESK;
  return (
    <section className="tf cy-keep" aria-labelledby="tf-title">
      <div ref={wrapRef} className="tf-wrap" style={{ height: `${g.vh}vh` }}>
        <div ref={stickyRef} className="tf-sticky">
          <canvas ref={canvasRef} className="tf-canvas" aria-hidden="true" />
          <div ref={stageRef} className="tf-stage" style={{ width: g.W, height: g.H }}>
            <h2 id="tf-title" className="tf-h" dir={rtl ? "rtl" : "ltr"} style={{ top: g.headTop, fontSize: g.size }}>
              {t.a}{mobile ? <br /> : " "}{t.b ? `${t.b} ` : ""}
              <span ref={hlRef} className="tf-hl" data-on="0">{t.word}</span>
              <span ref={dotsRef}>...</span>
              <span className="tf-sr"> {t.revPre}{t.revWord}{t.revPost}</span>
            </h2>
            <ul className="tf-cards" dir={rtl ? "rtl" : "ltr"}>
              {t.cards.map((c, i) => {
                const b = g.cards[rtl && !mobile ? 3 - i : i];
                return (
                  <li key={i} ref={(el) => { cardRefs.current[i] = el; }} className="tf-card" data-on="0"
                    style={{ left: b.l, top: b.t, width: b.w, height: b.h, padding: g.pad }}>
                    <div className="tf-txt">
                      {mobile ? (
                        /* phone: the dot sits on the title's line, before the text */
                        <div className="tf-head">
                          <span className="tf-dot" />
                          <div className="tf-ct" style={{ fontSize: g.cardSize }}>{c.t}</div>
                        </div>
                      ) : (
                        <Fragment>
                          <span className="tf-dot" />
                          <div className="tf-ct" style={{ fontSize: g.cardSize, marginTop: g.gap[0] }}>{c.t}</div>
                        </Fragment>
                      )}
                      <div className="tf-cs" style={{ marginTop: g.gap[1] }}>
                        {mobile ? `${c.s[0]} ${c.s[1]}` : <Fragment>{c.s[0]}<br />{c.s[1]}</Fragment>}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div ref={revRef} className="tf-rev" aria-hidden="true" data-on="0" dir={rtl ? "rtl" : "ltr"}
              style={{ top: g.rev, fontSize: g.size }}>
              {t.revPre}<span className="tf-hl">{t.revWord}</span>{t.revPost}
            </div>
          </div>
          <div className="tf-rail" aria-hidden="true"><i ref={railRef} /></div>
        </div>
      </div>
    </section>
  );
}
