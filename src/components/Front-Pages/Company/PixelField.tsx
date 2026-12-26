"use client";

import { useEffect, useRef } from "react";

/* Animated background of soft horizontal bars on a grid. Bars breathe slowly and light up around the cursor.
   `hero` keeps the bars to the two page edges, clear of the headline; `news` fills the block, stronger towards
   the bottom; `card` fills a card with one colour. The cursor is tracked on the parent element, so text on top
   does not block it. With reduced motion the bars are drawn once and stay still. */
type Kind = "hero" | "news" | "card";
type Cell = { c: number; r: number; rgb: string; a: number; ph: number; glow: number };

const SKY = "106,169,207", SUN = "245,184,0", BLUE = "0,77,119", TEAL = "130,205,215";
const ROW = 32;
const rand = (a: number, b: number, s: number) => {
  const n = Math.sin(a * 127.1 + b * 311.7 + s * 74.7) * 43758.5453;
  return n - Math.floor(n);
};

export default function PixelField({ kind, color = SKY, seed = 1 }: { kind: Kind; color?: string; seed?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current, host = cv?.parentElement, g = cv?.getContext("2d");
    if (!cv || !host || !g) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rtl = getComputedStyle(cv).direction === "rtl";
    let colW = 170, W = 0, H = 0, x0 = 0, cells: Cell[] = [], raf = 0, seen = false, mx = -9999, my = -9999;

    const build = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight;
      if (kind === "card") colW = W / 4;
      cv.width = W * dpr; cv.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      x0 = kind === "card" ? 0 : (W / 2) % colW - colW; // a column edge always sits on the centre line
      cells = [];
      for (let c = 0; c * colW + x0 < W; c++)
        for (let r = 0; r * ROW < H; r++) {
          const x = c * colW + x0, v = rand(c, r, seed), w = rand(c, r, seed + 9);
          let a = 0, rgb = color;
          if (kind === "hero") {
            const right = x - W / 2;
            if (right < 500 && x + colW > W / 2 - 670) continue; // the reading column
            rgb = right < 0 ? TEAL : right < 660 ? SKY : SUN;
            a = r < 3 || r > 26 ? 0 : v > 0.52 ? 0.08 + w * w * 0.5 : 0;
          } else if (kind === "news") {
            const down = r * ROW / H;
            rgb = w < 0.2 ? SUN : w < 0.36 ? BLUE : SKY;
            a = v > 0.5 ? down * (0.1 + v * 0.34) * (rgb === BLUE ? 0.5 : 1) : 0;
          } else a = 0.12 + v * v * 0.88;
          cells.push({ c, r, rgb, a, ph: w * 6.28, glow: 0 });
        }
    };
    const draw = (t: number) => {
      g.clearRect(0, 0, W, H);
      for (const k of cells) {
        const x = k.c * colW + x0, y = k.r * ROW;
        const d = Math.hypot((rtl ? W - mx : mx) - x - colW / 2, my - y - ROW / 2);
        k.glow += (Math.max(0, 1 - d / 240) - k.glow) * 0.09;
        const a = Math.min(1, k.a * (0.78 + 0.22 * Math.sin(t / 1300 + k.ph)) + k.glow * (kind === "card" ? 0.5 : 0.62));
        if (a < 0.01) continue;
        const left = rtl ? W - x - colW : x;
        const f = g.createLinearGradient(rtl ? left + colW : left, 0, rtl ? left : left + colW, 0);
        f.addColorStop(0, `rgba(${k.rgb},${a.toFixed(3)})`);
        f.addColorStop(1, `rgba(${k.rgb},${(a * (kind === "hero" ? 0 : 0.08)).toFixed(3)})`);
        g.fillStyle = f;
        g.fillRect(left, y, colW, ROW);
      }
    };
    const loop = (t: number) => { draw(t); raf = requestAnimationFrame(loop); };
    const run = () => { cancelAnimationFrame(raf); if (seen && !still) raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => { const b = cv.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; };
    const leave = () => { mx = my = -9999; };

    const ro = new ResizeObserver(() => { build(); draw(0); });
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
    ro.observe(cv); io.observe(cv);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [kind, color, seed]);
  return <canvas ref={ref} className={`al-px al-px-${kind}`} aria-hidden="true" />;
}
