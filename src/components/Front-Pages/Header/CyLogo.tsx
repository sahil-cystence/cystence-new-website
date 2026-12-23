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
 * Same 112x22 drawing as the #svg-1132801315_6857 symbol, with one <text> per letter.
 */
const LETTERS: [string, number][] = [
  ["C", 28],
  ["Y", 39.31],
  ["S", 50.5],
  ["T", 60.7],
  ["E", 71.06],
  ["N", 80.63],
  ["C", 92.23],
  ["E", 103.55],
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
    const letters = Array.from(el.querySelectorAll<SVGTextElement>(".cy-logo-letter"));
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
      {LETTERS.map(([ch, x], i) => (
        <text
          key={i}
          className="cy-logo-letter"
          x={x}
          y="16.2"
          fill="#002233"
          fontFamily="Inter, General Sans, Arial, sans-serif"
          fontSize="13.2"
          fontWeight="700"
        >
          {ch}
        </text>
      ))}
    </svg>
  );
}
