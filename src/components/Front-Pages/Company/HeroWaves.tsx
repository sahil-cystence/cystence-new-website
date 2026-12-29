"use client";

import { useEffect, useRef } from "react";

/* Hero of the About page: a logo zoom over rings of dots. `z` is the zoom level: 0 = small badge above the headline,
   1 = the logo fills the screen (first scroll), 2 = the camera has flown through the opening of the logo (second scroll).
   The scroll position only picks the level; a spring moves `z` there, so each step plays smoothly on any mouse or trackpad.
   `z` is published as --z on [data-pin] for the titles. The logo is drawn here, not scaled in the DOM, to stay sharp at any
   size; at rest the `.ao-badge` element shows instead. The badge's centre and width, and the middle of the first title,
   are read from the page on resize, so the drawing follows the CSS layout.
   Polish: the rings open out from the logo on load; each ring cross-fades between its quiet and its lit colour as the wave
   passes instead of switching; a soft bloom, painted on a small canvas and scaled up, sits behind the dots; and the dots
   near the pointer grow and step aside, following a smoothed pointer. Bloom strength is --bloom in about-orbit.css.
   Depth: the rings sit on a plane that leans slightly towards the pointer (or sways slowly without one), so the nearer
   side of each ring draws a little larger; dots shrink towards the screen edges. Kept quiet on purpose.
   With reduced motion it is drawn once, at level 0. */
const GAP = 27, STEP_1 = 30, STEP_2 = 340; // px scrolled
const MARK = ["M758.8 367.8A262 262 0 1 0 543.4 840.6", "M709.6 836.2A262 262 0 0 0 867.7 675.3", "M505 470L632 640V908", "M632 640L872 352"];
const MID = [620, 610], HOLE = [640, 480], HOLE_R = 55; // logo units: its centre, and the open space the camera flies through
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (n: number) => 1 - Math.pow(1 - clamp(n), 3);
const smooth = (a: number, b: number, n: number) => { const k = clamp((n - a) / (b - a)); return k * k * (3 - 2 * k); };
const LOW = 5; // the bloom canvas is this many times smaller than the screen

export default function HeroWaves() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current, g = cv?.getContext("2d"), pin = cv?.closest<HTMLElement>("[data-pin]");
    const lo = document.createElement("canvas"), b = lo.getContext("2d");
    const badge = pin?.querySelector<HTMLElement>(".ao-badge"), title = pin?.querySelector<HTMLElement>(".ao-title-1");
    if (!cv || !g || !pin || !b) return;
    const blur = "filter" in b, born = performance.now() / 1000;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mark = MARK.map((d) => new Path2D(d));
    let bY = 0, bW = 168, tY = 0, W = 0, H = 0, dpr = 1, raf = 0, seen = false, mx = -999, my = -999, px = -999, py = -999, frame = 0, last = 0, z = -1, v = 0, col: string[] = [], bloom = 0.6;
    const paint = () => {
      const s = getComputedStyle(cv);
      col = ["--d0", "--d1", "--d2", "--logo", "--badge"].map((k) => s.getPropertyValue(k).trim());
      bloom = parseFloat(s.getPropertyValue("--bloom")) || 0.6;
    };
    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
      lo.width = Math.max(1, Math.round(W / LOW)); lo.height = Math.max(1, Math.round(H / LOW));
      // both are centred by a translate, so their layout top is the badge's centre and the title's top edge
      bY = badge ? badge.offsetTop : H * 0.32; bW = badge ? badge.offsetWidth : 168;
      tY = title ? title.offsetTop + title.offsetHeight / 2 : H * 0.57;
    };
    const step = (ms: number) => {
      const y = still ? 0 : -pin.getBoundingClientRect().top;
      const to = y < STEP_1 ? 0 : y < STEP_2 ? 1 + 0.1 * ((y - STEP_1) / (STEP_2 - STEP_1)) : 2;
      if (z < 0) z = to; // opened part way down the page
      let dt = Math.min(0.1, (ms - last) / 1000); last = ms;
      for (; dt > 0; dt -= 0.016) { const h = Math.min(dt, 0.016); v += (30 * (to - z) - 11 * v) * h; z += v * h; }
      if (Math.abs(to - z) < 0.001 && Math.abs(v) < 0.001) { z = to; v = 0; }
      z = Math.min(2, Math.max(0, z));
      pin.style.setProperty("--z", z.toFixed(4));
      pin.classList.toggle("ao-zoom", z > 0);
    };
    const draw = (ms: number) => {
      if (frame++ % 30 === 0) paint(); // picks up a light/dark switch
      const t = ms / 1000, a1 = clamp(z), a2 = clamp(z - 1), open = still ? 1 : ease((t - born - 0.2) / 1.6);
      const cx = W / 2, cy = mix(mix(bY, H * 0.5, a1), H * 0.42, a2);
      if (px < -900) { px = mx; py = my; } else { px += (mx - px) * 0.14; py += (my - py) * 0.14; }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);

      const spread = (1 + z * 0.45) * mix(0.6, 1, open), r0 = Math.min(84, H * 0.095) + 26, far = Math.hypot(W / 2, H * 0.68);
      const tx = Math.min(360, W * 0.5), titleY = z < 1 ? tY : H * 0.42, clear = Math.max(clamp(1 - z * 2), clamp((z - 1.5) * 2));
      const lean = px > -900, turnY = (lean ? ((px - W / 2) / W) * 0.14 : 0) + 0.03 * Math.sin(t * 0.31);
      const turnX = (lean ? ((py - H / 2) / H) * -0.12 : 0) + 0.02 * Math.cos(t * 0.23);
      const cY = Math.cos(turnY), sY = Math.sin(turnY), cX = Math.cos(turnX), sX = Math.sin(turnX);
      for (let k = 0, r = r0; r * spread < far; k++, r += GAP) {
        const R = r * spread, n = Math.round((2 * Math.PI * r) / GAP), spin = (k % 2 ? 1 : -1) * t * (6 / r) + k * 0.4;
        const phase = k * 0.62 - t * 1.5 - z * 4, wave = Math.pow(0.5 + 0.5 * Math.sin(phase), 3), fade = 1 - (R / far) * 0.62;
        // rings open from the centre outwards on load
        const from = Math.min(0.7, k * 0.022), shown = smooth(from, from + 0.3, open);
        if (shown <= 0) continue;
        g.beginPath();
        for (let i = 0; i < n; i++) {
          const a = (i / n) * 6.2832 + spin, ox = Math.cos(a) * R, oy = Math.sin(a) * R;
          const zx = ox * sY, depth = 1100 / (1100 + oy * sX + zx * cX); // turn the ring plane, then look at it in perspective
          let x = cx + ox * cY * depth, y = cy + (oy * cX - zx * sX) * depth;
          if (x < -6 || x > W + 6 || y < -6 || y > H + 6) continue;
          const text = clamp((Math.hypot((x - cx) / tx, (y - titleY) / 128) - 0.85) * 2.2);
          const dx = x - px, dy = y - py, dist = Math.hypot(dx, dy) || 1, near = Math.max(0, 1 - dist / 170);
          x += (dx / dist) * near * near * 12; y += (dy / dist) * near * near * 12; // dots step aside for the pointer
          const edge = smooth(0, 110, Math.min(x, W - x, y, H - y));
          const s = (1.15 + wave * 2.5 * (0.7 + 0.3 * Math.sin(a * 3 + t)) + near * near * 4) * depth * (1 + z * 0.15) * mix(1, text, clear) * mix(0.35, 1, edge);
          if (s < 0.25) continue;
          g.moveTo(x + s, y); g.arc(x, y, s, 0, 6.2832);
        }
        // the same dots twice: the quiet colour fades out as the lit one fades in, so a ring never pops from one to the other
        const base = (0.3 + wave * 0.7) * fade * shown, lit = smooth(0.08, 0.42, wave);
        g.globalAlpha = base * (1 - lit); g.fillStyle = col[0]; g.fill();
        g.globalAlpha = base * lit; g.fillStyle = Math.floor(phase / 6.2832 + 0.25) % 3 === 0 ? col[2] : col[1]; g.fill();
      }

      // bloom: a small blurred copy of the dots, laid behind them
      b.setTransform(1, 0, 0, 1, 0, 0); b.clearRect(0, 0, lo.width, lo.height);
      if (blur) b.filter = "blur(2.5px)";
      b.drawImage(cv, 0, 0, lo.width, lo.height);
      if (blur) b.filter = "none";
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "destination-over"; g.globalAlpha = bloom;
      g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
      g.drawImage(lo, 0, 0, cv.width, cv.height);
      g.globalCompositeOperation = "source-over";

      if (z > 0 && z < 1.98) {
        const s0 = (0.6 * bW) / 640; // the mark fills 60% of the badge
        const s1 = Math.min(H * 0.64, W * 0.8) / 680, s2 = (Math.hypot(W / 2, H * 0.58) * 1.25) / HOLE_R;
        const s = z < 1 ? s0 * Math.pow(s1 / s0, a1) : s1 * Math.pow(s2 / s1, a2), aim = 1 - Math.pow(1 - a2, 3);
        const k = s * dpr;
        g.setTransform(k, 0, 0, k, cx * dpr - mix(MID[0], HOLE[0], aim) * k, cy * dpr - mix(MID[1], HOLE[1], aim) * k);
        g.globalAlpha = clamp(1 - z * 1.5);
        g.fillStyle = col[4]; g.beginPath(); g.arc(MID[0], MID[1], 533, 0, 6.2832); g.fill();
        g.globalAlpha = 1; g.lineWidth = 96; g.strokeStyle = col[3];
        mark.forEach((d) => g.stroke(d));
      }
      g.globalAlpha = 1;
    };
    const loop = (ms: number) => { step(ms); draw(ms); raf = requestAnimationFrame(loop); };
    const run = () => { cancelAnimationFrame(raf); if (seen && !still) { last = performance.now(); raf = requestAnimationFrame(loop); } };
    const move = (e: PointerEvent) => { const b = cv.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; };
    const ro = new ResizeObserver(() => { size(); frame = 0; const now = performance.now(); step(now); draw(still ? born * 1000 + 4000 : now); });
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
    ro.observe(cv); io.observe(cv);
    if (title) ro.observe(title); // its height settles once the web font has loaded
    window.addEventListener("pointermove", move, { passive: true });
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} className="ao-waves" aria-hidden="true" />;
}
