"use client";

import { useEffect, useRef } from "react";

/* Hero of the About page: the logo zoom on a plain background. `z` is the zoom level: 0 = the still logo badge above the
   headline, 1 = the logo fills the screen (first scroll), 2 = the camera has flown through the opening of the logo
   (second scroll). The scroll position only picks the level; a spring moves `z` there, so each step plays smoothly on any
   mouse or trackpad. `z` is published as --z on [data-pin] for the titles. The logo is drawn here, not scaled in the DOM,
   to stay sharp at any size; at rest (z = 0) nothing is drawn and the `.ao-badge` element shows instead. The badge's
   centre and width are read from the page on resize, so the zoom starts exactly on it.
   The badge's circle, edge line and shadow are not drawn here: the `.ao-badge` element itself is moved, scaled and faded
   (--bdy, --bm, --ba) in step with the drawn logo, so scrolling back up brings the logo and its circle home together.
   Every stroke setting is set on each draw: a canvas keeps its settings across hot reloads and remounts.
   With reduced motion nothing is pinned or drawn (see about-orbit.css). */
const STEP_1 = 30, STEP_2 = 340; // px scrolled
/* Below this zoom level the real `.ao-badge` shows and nothing is drawn, so near the top the hero is exactly its resting
   self (badge with its ring and shadow). The spring also snaps home once it is this close, instead of creeping in. */
const REST = 0.015;
const MARK = ["M758.8 367.8A262 262 0 1 0 543.4 840.6", "M709.6 836.2A262 262 0 0 0 867.7 675.3", "M505 470L632 640V908", "M632 640L872 352"];
const MID = [612, 594.5], HOLE = [640, 480], HOLE_R = 55; // logo units: its centre, and the open space the camera flies through
const SHARE = 0.72, BOX = 680; // the mark's view box in the badge: BOX logo units wide, drawn at SHARE of the badge width
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export default function HeroWaves() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current, g = cv?.getContext("2d"), pin = cv?.closest<HTMLElement>("[data-pin]");
    const badge = pin?.querySelector<HTMLElement>(".ao-badge");
    if (!cv || !g || !pin) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mark = MARK.map((d) => new Path2D(d));
    let bY = 0, bW = 168, W = 0, H = 0, dpr = 1, raf = 0, seen = false, frame = 0, last = 0, z = -1, v = 0, drawn = -1;
    let logo = "#000";
    const paint = () => { logo = getComputedStyle(cv).getPropertyValue("--logo").trim() || logo; };
    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
      // the badge is centred by a translate, so its layout top is its centre
      bY = badge ? badge.offsetTop : H * 0.4; bW = badge ? badge.offsetWidth : 168;
      drawn = -1;
    };
    const step = (ms: number) => {
      const y = still ? 0 : -pin.getBoundingClientRect().top;
      const to = y < STEP_1 ? 0 : y < STEP_2 ? 1 + 0.1 * ((y - STEP_1) / (STEP_2 - STEP_1)) : 2;
      if (z < 0) z = to; // opened part way down the page
      let dt = Math.min(0.1, (ms - last) / 1000); last = ms;
      for (; dt > 0; dt -= 0.016) { const h = Math.min(dt, 0.016); v += (30 * (to - z) - 11 * v) * h; z += v * h; }
      if (Math.abs(to - z) < REST && Math.abs(v) < 0.1) { z = to; v = 0; }
      z = Math.min(2, Math.max(0, z));
      pin.style.setProperty("--z", z.toFixed(4));
      pin.classList.toggle("ao-zoom", z > REST);
    };
    const draw = () => {
      if (frame++ % 30 === 0) { paint(); drawn = -1; } // picks up a light/dark switch
      if (z === drawn) return; // nothing moved
      drawn = z;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, cv.width, cv.height);
      const a1 = clamp(z), a2 = clamp(z - 1), cx = W / 2, cy = mix(mix(bY, H * 0.5, a1), H * 0.42, a2);
      const s0 = (SHARE * bW) / BOX; // same size as the mark in the badge
      const s1 = Math.min(H * 0.64, W * 0.8) / BOX, s2 = (Math.hypot(W / 2, H * 0.58) * 1.25) / HOLE_R;
      const s = z < 1 ? s0 * Math.pow(s1 / s0, a1) : s1 * Math.pow(s2 / s1, a2), aim = 1 - Math.pow(1 - a2, 3);
      // the badge circle follows the logo's centre and size, and fades out between z = 0.25 and 0.75 (gone after that)
      if (badge) {
        const fade = Math.min(z, 0.75);
        badge.style.setProperty("--bdy", `${(mix(bY, H * 0.5, clamp(fade)) - bY).toFixed(2)}px`);
        badge.style.setProperty("--bm", Math.pow(s1 / s0, fade).toFixed(4));
        badge.style.setProperty("--ba", clamp((0.75 - z) / 0.5).toFixed(3));
      }
      if (z <= REST || z >= 1.98) return;
      const k = s * dpr;
      g.setTransform(k, 0, 0, k, cx * dpr - mix(MID[0], HOLE[0], aim) * k, cy * dpr - mix(MID[1], HOLE[1], aim) * k);
      g.globalAlpha = 1; g.lineWidth = 96; g.lineCap = "butt"; g.lineJoin = "miter"; g.setLineDash([]); g.strokeStyle = logo;
      mark.forEach((d) => g.stroke(d));
    };
    const loop = (ms: number) => { step(ms); draw(); raf = requestAnimationFrame(loop); };
    const run = () => { cancelAnimationFrame(raf); if (seen && !still) { last = performance.now(); raf = requestAnimationFrame(loop); } };
    const ro = new ResizeObserver(() => { size(); frame = 0; step(performance.now()); draw(); });
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
    ro.observe(cv); io.observe(cv);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);
  return <canvas ref={ref} className="ao-waves" aria-hidden="true" />;
}
