"use client";

import { useEffect, useRef } from "react";
import { animate, createTimeline, stagger, svg, utils, type AnimationParams } from "animejs";

/*
 * Navbar wordmark: the CY mark + "CYSTENCE", animated with anime.js
 * (modelled on the anime.js logo intro and line-drawing examples in Motion Design/anime/examples).
 *   - On page load: the four strokes of the CY mark draw in one after another while the
 *     mark springs up to size, then the letters splash in left to right (rise, overshoot, squash, settle).
 *   - After that the full wordmark always stays visible. A wave runs through the letters and the
 *     mark turns once when the page scrolls down past the top (backwards when it comes back up),
 *     and again when the pointer moves onto the logo.
 * Same 112x22 drawing as the #svg-1132801315_6857 symbol, with one outlined path per letter.
 * The letters follow the official Cystence logotype (a DIN-style bold): they are Barlow Semi Condensed Bold
 * (SIL Open Font License) turned into outlines, with 0.02em tracking, a cap height about half the mark's height and
 * a gap of about a fifth of it, as in the brand logo file. Outlines need no font download and look the same everywhere.
 */
const LETTERS: [string, string][] = [
  ["C", "M25 13.24V9.23Q25 8.29 25.41 7.58Q25.82 6.86 26.57 6.47Q27.32 6.08 28.3 6.08Q29.29 6.08 30.04 6.47Q30.79 6.85 31.2 7.54Q31.61 8.23 31.61 9.16V9.23Q31.61 9.3 31.56 9.36Q31.51 9.42 31.44 9.42L29.75 9.49Q29.57 9.49 29.57 9.33V9.14Q29.57 8.55 29.23 8.19Q28.88 7.83 28.3 7.83Q27.73 7.83 27.38 8.19Q27.03 8.55 27.03 9.14V13.37Q27.03 13.96 27.38 14.32Q27.73 14.67 28.3 14.67Q28.88 14.67 29.23 14.32Q29.57 13.96 29.57 13.37V13.18Q29.57 13.02 29.75 13.02L31.44 13.1Q31.51 13.1 31.56 13.15Q31.61 13.2 31.61 13.27V13.31Q31.61 14.24 31.2 14.94Q30.79 15.65 30.04 16.03Q29.29 16.42 28.3 16.42Q27.32 16.42 26.57 16.03Q25.82 15.64 25.41 14.91Q25 14.19 25 13.24Z"],
  ["Y", "M35.35 16.11V12.42L35.33 12.33L32.83 6.4Q32.82 6.37 32.82 6.32Q32.82 6.2 32.96 6.2H34.78Q34.94 6.2 34.98 6.34L36.33 9.99Q36.34 10.04 36.37 10.04Q36.4 10.04 36.41 9.99L37.75 6.34Q37.8 6.2 37.96 6.2H39.77Q39.88 6.2 39.9 6.26Q39.93 6.32 39.9 6.4L37.39 12.33L37.38 12.42V16.11Q37.38 16.18 37.33 16.24Q37.28 16.29 37.21 16.29H35.52Q35.45 16.29 35.4 16.24Q35.35 16.18 35.35 16.11Z"],
  ["S", "M41.07 13.59V13.21Q41.07 13.14 41.12 13.09Q41.17 13.04 41.25 13.04H42.91Q42.98 13.04 43.03 13.09Q43.08 13.14 43.08 13.21V13.49Q43.08 13.99 43.45 14.33Q43.83 14.67 44.46 14.67Q45.03 14.67 45.32 14.38Q45.62 14.09 45.62 13.65Q45.62 13.31 45.43 13.08Q45.24 12.84 44.9 12.63Q44.57 12.42 43.86 12.06Q42.99 11.63 42.44 11.25Q41.9 10.87 41.51 10.28Q41.12 9.69 41.12 8.85Q41.12 8.02 41.51 7.39Q41.91 6.76 42.63 6.42Q43.35 6.08 44.28 6.08Q45.24 6.08 45.99 6.45Q46.74 6.82 47.16 7.48Q47.58 8.15 47.58 9.01V9.3Q47.58 9.37 47.53 9.42Q47.48 9.48 47.41 9.48H45.75Q45.68 9.48 45.63 9.42Q45.58 9.37 45.58 9.3V9.04Q45.58 8.52 45.21 8.18Q44.85 7.83 44.23 7.83Q43.71 7.83 43.42 8.1Q43.12 8.36 43.12 8.84Q43.12 9.17 43.3 9.42Q43.47 9.66 43.83 9.89Q44.19 10.11 44.93 10.47L45.23 10.64Q46.07 11.11 46.53 11.44Q47 11.78 47.32 12.3Q47.64 12.82 47.64 13.56Q47.64 14.87 46.75 15.64Q45.86 16.42 44.39 16.42Q43.4 16.42 42.65 16.06Q41.9 15.71 41.48 15.07Q41.07 14.42 41.07 13.59Z"],
  ["T", "M55.6 6.37V7.79Q55.6 7.86 55.55 7.91Q55.5 7.96 55.43 7.96H53.24Q53.16 7.96 53.16 8.03V16.13Q53.16 16.2 53.11 16.25Q53.06 16.3 52.99 16.3H51.3Q51.23 16.3 51.18 16.25Q51.13 16.2 51.13 16.13V8.03Q51.13 7.96 51.06 7.96H48.94Q48.86 7.96 48.81 7.91Q48.76 7.86 48.76 7.79V6.37Q48.76 6.3 48.81 6.25Q48.86 6.2 48.94 6.2H55.43Q55.5 6.2 55.55 6.25Q55.6 6.3 55.6 6.37Z"],
  ["E", "M63 7.95H59.14Q59.07 7.95 59.07 8.02V10.27Q59.07 10.34 59.14 10.34H61.55Q61.62 10.34 61.67 10.39Q61.72 10.44 61.72 10.51V11.91Q61.72 11.99 61.67 12.04Q61.62 12.09 61.55 12.09H59.14Q59.07 12.09 59.07 12.16V14.48Q59.07 14.55 59.14 14.55H63Q63.08 14.55 63.13 14.6Q63.18 14.66 63.18 14.73V16.13Q63.18 16.2 63.13 16.25Q63.08 16.3 63 16.3H57.2Q57.13 16.3 57.08 16.25Q57.03 16.2 57.03 16.13V6.37Q57.03 6.3 57.08 6.25Q57.13 6.2 57.2 6.2H63Q63.08 6.2 63.13 6.25Q63.18 6.3 63.18 6.37V7.77Q63.18 7.84 63.13 7.9Q63.08 7.95 63 7.95Z"],
  ["N", "M69.83 6.2H71.5Q71.58 6.2 71.63 6.25Q71.68 6.3 71.68 6.37V16.13Q71.68 16.2 71.63 16.25Q71.58 16.3 71.5 16.3H69.74Q69.6 16.3 69.54 16.17L66.79 10.3Q66.76 10.25 66.73 10.25Q66.7 10.25 66.7 10.31L66.71 16.13Q66.71 16.2 66.66 16.25Q66.61 16.3 66.54 16.3H64.87Q64.79 16.3 64.74 16.25Q64.69 16.2 64.69 16.13V6.37Q64.69 6.3 64.74 6.25Q64.79 6.2 64.87 6.2H66.61Q66.76 6.2 66.81 6.33L69.57 12.2Q69.6 12.25 69.63 12.25Q69.66 12.25 69.66 12.19V6.37Q69.66 6.3 69.71 6.25Q69.76 6.2 69.83 6.2Z"],
  ["C", "M73.32 13.24V9.23Q73.32 8.29 73.73 7.58Q74.14 6.86 74.89 6.47Q75.64 6.08 76.63 6.08Q77.61 6.08 78.36 6.47Q79.11 6.85 79.52 7.54Q79.93 8.23 79.93 9.16V9.23Q79.93 9.3 79.88 9.36Q79.83 9.42 79.76 9.42L78.07 9.49Q77.9 9.49 77.9 9.33V9.14Q77.9 8.55 77.55 8.19Q77.2 7.83 76.63 7.83Q76.05 7.83 75.7 8.19Q75.36 8.55 75.36 9.14V13.37Q75.36 13.96 75.7 14.32Q76.05 14.67 76.63 14.67Q77.2 14.67 77.55 14.32Q77.9 13.96 77.9 13.37V13.18Q77.9 13.02 78.07 13.02L79.76 13.1Q79.83 13.1 79.88 13.15Q79.93 13.2 79.93 13.27V13.31Q79.93 14.24 79.52 14.94Q79.11 15.65 78.36 16.03Q77.61 16.42 76.63 16.42Q75.64 16.42 74.89 16.03Q74.14 15.64 73.73 14.91Q73.32 14.19 73.32 13.24Z"],
  ["E", "M87.49 7.95H83.62Q83.55 7.95 83.55 8.02V10.27Q83.55 10.34 83.62 10.34H86.03Q86.1 10.34 86.16 10.39Q86.21 10.44 86.21 10.51V11.91Q86.21 11.99 86.16 12.04Q86.1 12.09 86.03 12.09H83.62Q83.55 12.09 83.55 12.16V14.48Q83.55 14.55 83.62 14.55H87.49Q87.56 14.55 87.61 14.6Q87.66 14.66 87.66 14.73V16.13Q87.66 16.2 87.61 16.25Q87.56 16.3 87.49 16.3H81.69Q81.62 16.3 81.57 16.25Q81.52 16.2 81.52 16.13V6.37Q81.52 6.3 81.57 6.25Q81.62 6.2 81.69 6.2H87.49Q87.56 6.2 87.61 6.25Q87.66 6.3 87.66 6.37V7.77Q87.66 7.84 87.61 7.9Q87.56 7.95 87.49 7.95Z"],
];

const STROKES = [
  "M758.8 367.8 A262 262 0 1 0 543.4 840.6",
  "M709.6 836.2 A262 262 0 0 0 867.7 675.3",
  "M505 470 L632 640 L632 908",
  "M632 640 L872 352",
];

/* letters rise past their line, squash as they land, then settle */
const splashIn: AnimationParams = {
  opacity: { to: [0, 1], duration: 160, ease: "outQuad" },
  translateY: [
    { to: [12, -4], duration: 220, ease: "outQuad" },
    { to: 0, duration: 420, ease: "outElastic(1, .55)" },
  ],
  scaleY: [
    { to: [0.5, 1.2], duration: 180, ease: "outSine" },
    { to: 0.88, duration: 120, ease: "inOutSine" },
    { to: 1, duration: 260, ease: "outQuad" },
  ],
  scaleX: [
    { to: [0.8, 0.95], duration: 180, ease: "outSine" },
    { to: 1.08, duration: 120, ease: "inOutSine" },
    { to: 1, duration: 260, ease: "outQuad" },
  ],
};

export default function CyLogo() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const letters = Array.from(el.querySelectorAll<SVGPathElement>(".cy-logo-letter"));
    const mark = el.querySelector<SVGGElement>(".cy-logo-mark")!;
    const strokes = svg.createDrawable(Array.from(el.querySelectorAll<SVGPathElement>(".cy-logo-stroke")));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.removeAttribute("data-hidden");
    if (still) return;

    const running: { revert: () => unknown }[] = [];
    const track = <A extends { revert: () => unknown }>(a: A) => {
      running.push(a);
      if (running.length > 8) running.shift(); // only recent ones can still be playing
      return a;
    };

    // load: strokes draw in, mark springs up, letters splash in
    utils.set(letters, { opacity: 0, translateY: 12 });
    utils.set(strokes, { draw: "0 0" });
    utils.set(mark, { scale: 0.55 });
    track(
      createTimeline()
        .add(strokes, { draw: ["0 0", "0 1"], duration: 520, ease: "inOutQuad" }, stagger(110))
        .add(mark, { scale: [0.55, 1], duration: 900, ease: "outElastic(1, .6)" }, 0)
        .add(letters, splashIn, stagger(45, { start: 560 }))
    );

    // later: a wave runs through the letters (they stay visible) and the mark turns once,
    // forwards when the page scrolls down past the top, backwards when it comes back, and on hover
    let busy = false;
    const wave = (dir: 1 | -1) => {
      if (busy) return;
      busy = true;
      track(
        animate(letters, {
          translateY: [
            { to: -5, duration: 160, ease: "outQuad" },
            { to: 0, duration: 520, ease: "outElastic(1, .5)" },
          ],
          scaleY: [
            { to: 1.15, duration: 160, ease: "outQuad" },
            { to: 0.9, duration: 120, ease: "inOutSine" },
            { to: 1, duration: 300, ease: "outQuad" },
          ],
          delay: stagger(35, { from: dir === 1 ? "first" : "last" }),
        })
      );
      track(
        animate(mark, {
          rotate: { to: [0, dir * 360], duration: 900, ease: "inOutBack(1.4)" },
          onComplete: () => {
            utils.set(mark, { rotate: 0 });
            busy = false;
          },
        })
      );
    };

    let down = window.scrollY > 40, raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const d = window.scrollY > 40;
        if (d !== down) { down = d; wave(d ? 1 : -1); }
      });
    };
    const link = el.closest("a") ?? el;
    const onEnter = () => wave(1);
    window.addEventListener("scroll", onScroll, { passive: true });
    link.addEventListener("pointerenter", onEnter);
    return () => {
      window.removeEventListener("scroll", onScroll);
      link.removeEventListener("pointerenter", onEnter);
      cancelAnimationFrame(raf);
      running.forEach((a) => a.revert());
    };
  }, []);

  return (
    <svg
      ref={ref}
      className="cy-logo"
      role="img"
      aria-label="Cystence" // the letters are outlines, so this names the home link for screen readers
      data-hidden=""
      direction="ltr"
      style={{ width: "100%", height: "100%", overflow: "visible" }}
      viewBox="0 0 112 22"
    >
      <g className="cy-logo-mark">
        <g transform="scale(0.03235) translate(-290 -250)" fill="none" stroke="#002233" strokeWidth="112">
          {STROKES.map((d, i) => (
            <path key={i} className="cy-logo-stroke" d={d} />
          ))}
        </g>
      </g>
      {LETTERS.map(([ch, d], i) => (
        <path key={i} className="cy-logo-letter" data-letter={ch} d={d} fill="#002233" />
      ))}
    </svg>
  );
}
