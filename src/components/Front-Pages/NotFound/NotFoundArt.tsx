"use client";

import { useEffect, useRef } from "react";

/*
 * 404 art: a field of big "4" and "0" glyphs in the Cystence palette that drift and turn slowly,
 * overlapping like a pile; the cursor pushes them away. Canvas, seeded layout, pauses off-screen.
 */
const COLORS = ["#002233", "#004d77", "#6aa9cf", "#f5b800"];
const DARK = ["#e9eef1", "#8cc0e0", "#4f8fb8", "#f5b800"];

type G = { ch: string; x: number; y: number; s: number; r: number; vr: number; vx: number; vy: number; c: number; ox: number; oy: number };

export default function NotFoundArt() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seed = 404;
    const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    let W = 0, H = 0, dpr = 1, glyphs: G[] = [];
    const mouse = { x: -9999, y: -9999 };

    const build = () => {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      seed = 404;
      const n = Math.round((W * H) / 9000);
      glyphs = Array.from({ length: n }, () => {
        const big = rnd() < 0.35;
        const s = big ? 140 + rnd() * 160 : 40 + rnd() * 90;
        const x = rnd() * W, y = rnd() * H;
        return { ch: rnd() < 0.55 ? "4" : "0", x, y, ox: x, oy: y, s, r: (rnd() - 0.5) * 2.4, vr: (rnd() - 0.5) * 0.004, vx: (rnd() - 0.5) * 0.12, vy: (rnd() - 0.5) * 0.12, c: Math.floor(rnd() * 4) };
      }).sort((a, b) => a.s - b.s);
    };

    let raf = 0, visible = true, t0 = performance.now();
    const draw = (now: number) => {
      const dt = Math.min(48, now - t0); t0 = now;
      const dark = document.documentElement.classList.contains("cy-dark");
      const pal = dark ? DARK : COLORS;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (const g of glyphs) {
        if (!reduce) {
          g.ox += g.vx * dt * 0.06; g.oy += g.vy * dt * 0.06; g.r += g.vr * dt * 0.06;
          if (g.ox < -g.s) g.ox = W + g.s; if (g.ox > W + g.s) g.ox = -g.s;
          if (g.oy < -g.s) g.oy = H + g.s; if (g.oy > H + g.s) g.oy = -g.s;
          // cursor push with spring back
          const dx = g.x - mouse.x, dy = g.y - mouse.y, dist = Math.hypot(dx, dy), R = 180 + g.s * 0.4;
          let tx = g.ox, ty = g.oy;
          if (dist < R && dist > 0.1) { const f = (1 - dist / R) * 90; tx += (dx / dist) * f; ty += (dy / dist) * f; }
          g.x += (tx - g.x) * 0.08; g.y += (ty - g.y) * 0.08;
        }
        ctx.save();
        ctx.translate(g.x, g.y); ctx.rotate(g.r);
        ctx.font = `700 ${g.s}px "General Sans", Inter, Arial, sans-serif`;
        ctx.fillStyle = pal[g.c];
        ctx.fillText(g.ch, 0, 0);
        ctx.restore();
      }
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };

    build();
    raf = requestAnimationFrame(draw);
    const onResize = () => { build(); if (reduce) draw(performance.now()); };
    const onMove = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduce) { cancelAnimationFrame(raf); t0 = performance.now(); raf = requestAnimationFrame(draw); }
    });
    io.observe(cv);
    window.addEventListener("resize", onResize);
    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerleave", onLeave);
    document.fonts?.ready.then(() => { if (reduce) draw(performance.now()); });
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener("resize", onResize);
      cv.removeEventListener("pointermove", onMove); cv.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="nf-art" aria-hidden="true" />;
}
