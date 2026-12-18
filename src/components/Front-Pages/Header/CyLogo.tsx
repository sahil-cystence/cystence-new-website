"use client";

import { useEffect, useRef } from "react";

/*
 * Navbar wordmark: the CY mark + "CYSTENCE". Scrolling down collapses the word to "CY"
 * (letters S-T-E-N-C-E fold away right to left); back at the top it unfolds again.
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
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(set);
    };
    set();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <svg ref={ref} className="cy-logo" direction="ltr" style={{ width: "100%", height: "100%", overflow: "visible" }} viewBox="0 0 112 22">
      <g className="cy-logo-mark">
      <g transform="scale(0.03235) translate(-290 -250)" fill="none" stroke="#002233" strokeWidth="112">
        <path d="M758.8 367.8 A262 262 0 1 0 543.4 840.6" />
        <path d="M709.6 836.2 A262 262 0 0 0 867.7 675.3" />
        <path d="M505 470 L632 640 L632 908" />
        <path d="M632 640 L872 352" />
      </g>
      </g>
      {LETTERS.map(([ch, x], i) => (
        <text
          key={i}
          className={i < 2 ? "cy-logo-keep" : "cy-logo-fold"}
          x={x}
          y="16.2"
          fill="#002233"
          fontFamily="Inter, General Sans, Arial, sans-serif"
          fontSize="13.2"
          fontWeight="700"
          style={{ ["--k" as string]: i < 2 ? 0 : 7 - i }}
        >
          {ch}
        </text>
      ))}
    </svg>
  );
}
