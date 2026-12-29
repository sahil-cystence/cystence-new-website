import type { CSSProperties } from "react";

/* Drawings for the About page (AboutOrbit.tsx), all generated here: line art for the three service cards,
   the logo badge and small icons. Decorative, so hidden from readers. */
const SKY = "#6aa9cf", SUN = "#f5b800", BLUE = "#2f8fc4";
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const f = (n: number) => Math.round(n * 10) / 10;

const LINES = [
  // one entry rippling outwards from the top edge of the card
  range(11).map((i) => { const rx = 60 + i * 34, ry = 24 + i * 26; return `M${f(300 - rx)} -2a${rx} ${ry} 0 0 0 ${rx * 2} 0`; }),
  // one point feeding many
  range(17).map((i) => { const x = -40 + i * 29.5; return `M196 262Q${f(196 + (x - 196) * 0.16)} 170 ${f(x)} ${i % 2 ? -10 : 20}`; }),
  // many strands joining into one
  range(9).map((i) => { const y = 24 + i * 27; return `M-10 ${y}H90C210 ${y} 230 132 400 132`; }),
];
const STARS = [[[70, 58, 5], [132, 150, 4], [300, 6, 11], [246, 196, 4]], [[196, 34, 5], [60, 60, 9], [312, 104, 8], [196, 262, 6]], [[96, 51, 5], [44, 132, 4], [236, 158, 5], [330, 132, 8]]];

export function CardArt({ n }: { n: number }) {
  return (
    <svg className="ao-lines" viewBox="0 0 391 280" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`ao-l${n}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="391" y2={n === 1 ? 200 : 40}><stop stopColor={BLUE} /><stop offset=".55" stopColor={SKY} /><stop offset="1" stopColor={SUN} /></linearGradient>
        <radialGradient id={`ao-s${n}`}><stop style={{ stopColor: "var(--star)" }} /><stop offset=".3" style={{ stopColor: "var(--star)" }} stopOpacity=".55" /><stop offset="1" stopColor={SKY} stopOpacity="0" /></radialGradient>
      </defs>
      {LINES[n].map((d) => <path key={d} d={d} className="ao-line-dim" />)}
      {/* --i orders the lines as they draw in and as the running light passes along them */}
      <g className="ao-line-on" stroke={`url(#ao-l${n})`}>{LINES[n].map((d, i) => <path key={d} d={d} pathLength={1} style={{ "--i": i } as CSSProperties} />)}</g>
      <g className="ao-line-run" style={{ stroke: "var(--star)" }}>{LINES[n].map((d, i) => <path key={d} d={d} pathLength={1} style={{ "--i": i } as CSSProperties} />)}</g>
      {STARS[n].map(([x, y, r], i) => <g key={i} className="ao-star" style={{ animationDelay: `${i * -0.9}s` }}><circle cx={x} cy={y} r={r * 3} fill={`url(#ao-s${n})`} /><circle cx={x} cy={y} r={r / 2.4} style={{ fill: "var(--star)" }} /></g>)}
    </svg>
  );
}

const ICONS = [
  <path key="0" d="M3 4h3a4 4 0 0 1 4 4v3M17 4h-3a4 4 0 0 0-4 4M7 13.500a3 3 0 1 0 6 0a3 3 0 1 0-6 0" />,
  <path key="1" d="M10 2.500a7.500 7.500 0 1 0 .1 0M6.500 10.200l2.400 2.400L13.700 7.800" />,
  <path key="2" d="M5 2.500h10V17.500l-2.500-1.700L10 17.500l-2.500-1.700L5 17.500ZM8 7h4M8 10.500h4" />,
];
export const Icon = ({ n }: { n: number }) => <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[n]}</svg>;

/** The Cystence logo in a round badge; it draws itself on load, then the C and the Y keep moving on their own
    (`.ao-c` and `.ao-y` in about-orbit.css). */
export function LogoBadge() {
  return (
    <span className="ao-badge" aria-hidden="true">
      <svg viewBox="300 270 640 680" fill="none" strokeWidth="96">
        <g className="ao-c">
          <path className="ao-mark-c" d="M758.8 367.8A262 262 0 1 0 543.4 840.6" pathLength={1} />
          <path className="ao-mark-c" d="M709.6 836.2A262 262 0 0 0 867.7 675.3" pathLength={1} />
        </g>
        <g className="ao-y">
          <path className="ao-mark-y" d="M505 470L632 640V908" pathLength={1} />
          <path className="ao-mark-y" d="M632 640L872 352" pathLength={1} />
        </g>
      </svg>
    </span>
  );
}
