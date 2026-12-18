"use client";

import { useEffect, useRef } from "react";

/*
 * Navbar wordmark: the CY mark + "CYSTENCE". Scrolling down, the letters drop away and fade one
 * after another in a wave, from the last E back to the C, leaving only the CY mark (which stays
 * still). Back at the top they rise back in one by one, C first.
 * The CY mark flips over each time the word drops away or comes back, and it rolls with the page:
 * its rotation follows scrollY (--roll), clockwise as you scroll down, back as you scroll up.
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

export default function CyLogo() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const set = () => {
      raf = 0;
      el.toggleAttribute("data-collapsed", window.scrollY > 40);
      el.style.setProperty("--roll", `${(window.scrollY * 0.25).toFixed(1)}deg`);
    };
    // first state is set without animating (page loaded mid-scroll); transitions switch on a frame later
    const ready = requestAnimationFrame(() => el.setAttribute("data-ready", ""));
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(set);
    };
    set();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(ready);
    };
  }, []);

  return (
    <svg ref={ref} className="cy-logo" direction="ltr" style={{ width: "100%", height: "100%", overflow: "visible" }} viewBox="0 0 112 22">
      <g className="cy-logo-mark">
      <g className="cy-logo-flip">
      <g transform="scale(0.03235) translate(-290 -250)" fill="none" stroke="#002233" strokeWidth="112">
        <path d="M758.8 367.8 A262 262 0 1 0 543.4 840.6" />
        <path d="M709.6 836.2 A262 262 0 0 0 867.7 675.3" />
        <path d="M505 470 L632 640 L632 908" />
        <path d="M632 640 L872 352" />
      </g>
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
          style={{ ["--i" as string]: i }}
        >
          {ch}
        </text>
      ))}
    </svg>
  );
}
