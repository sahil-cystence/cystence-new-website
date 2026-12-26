/* Drawings for the About page (AboutOrbit.tsx), all generated here: line art for the three service cards, the three
   glowing brand shapes, the hanging strand between sections and small icons. Decorative, so hidden from readers. */
const SKY = "#6aa9cf", SUN = "#f5b800", BLUE = "#2f8fc4";
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const f = (n: number) => Math.round(n * 10) / 10;

const LINES = [
  // one entry rippling outwards
  range(11).map((i) => { const rx = 60 + i * 34, ry = 20 + i * 24; return `M${f(300 - rx)} 40a${rx} ${ry} 0 0 0 ${rx * 2} 0`; }),
  // one point feeding many
  range(17).map((i) => { const x = -40 + i * 29.5; return `M196 262Q${f(196 + (x - 196) * 0.16)} 170 ${f(x)} ${i % 2 ? -10 : 20}`; }),
  // many strands joining into one
  range(9).map((i) => { const y = 24 + i * 27; return `M-10 ${y}H90C210 ${y} 230 132 400 132`; }),
];
const STARS = [[[70, 92, 5], [132, 178, 4], [300, 40, 11], [246, 214, 4]], [[196, 34, 5], [60, 60, 9], [312, 104, 8], [196, 262, 6]], [[96, 51, 5], [44, 132, 4], [236, 158, 5], [330, 132, 8]]];

export function CardArt({ n }: { n: number }) {
  return (
    <svg className="ao-lines" viewBox="0 0 391 280" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`ao-l${n}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="391" y2={n === 1 ? 200 : 40}><stop stopColor={BLUE} /><stop offset=".55" stopColor={SKY} /><stop offset="1" stopColor={SUN} /></linearGradient>
        <radialGradient id={`ao-s${n}`}><stop style={{ stopColor: "var(--star)" }} /><stop offset=".3" style={{ stopColor: "var(--star)" }} stopOpacity=".55" /><stop offset="1" stopColor={SKY} stopOpacity="0" /></radialGradient>
      </defs>
      {LINES[n].map((d) => <path key={d} d={d} className="ao-line-dim" />)}
      <g className="ao-line-on" stroke={`url(#ao-l${n})`}>{LINES[n].map((d) => <path key={d} d={d} pathLength={1} />)}</g>
      {STARS[n].map(([x, y, r], i) => <g key={i} className="ao-star" style={{ animationDelay: `${i * -0.9}s` }}><circle cx={x} cy={y} r={r * 3} fill={`url(#ao-s${n})`} /><circle cx={x} cy={y} r={r / 2.4} style={{ fill: "var(--star)" }} /></g>)}
    </svg>
  );
}

/* The brand shapes: arch, leaf, circle. */
const SHAPES = ["M96 372V212a100 100 0 0 1 200 0V372Z", "M96 372V252a120 120 0 0 1 120-120H296V252a120 120 0 0 1-120 120Z", "M196 132a120 120 0 1 1 0 240a120 120 0 1 1 0-240Z"];
const TINT = [SKY, BLUE, SUN];
export function ShapeArt({ n }: { n: number }) {
  return (
    <svg className="ao-shape" viewBox="0 0 391 478" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`ao-g${n}`} x1="0" y1="0" x2=".7" y2="1"><stop stopColor={n === 2 ? "#ffe08a" : "#d6ecf8"} /><stop offset=".45" stopColor={TINT[n]} /><stop offset="1" stopColor={n === 2 ? "#a86b00" : "#003350"} /></linearGradient>
        <radialGradient id={`ao-h${n}`}><stop stopColor={TINT[n]} stopOpacity=".55" /><stop offset="1" stopColor={TINT[n]} stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="196" cy="252" r="260" fill={`url(#ao-h${n})`} />
      {[1.62, 1.4, 1.2].map((s, i) => <path key={s} d={SHAPES[n]} transform={`translate(${f(196 - 196 * s)} ${f(252 - 252 * s)}) scale(${s})`} stroke={TINT[n]} strokeOpacity={0.14 + i * 0.13} strokeWidth="1.2" />)}
      <path className="ao-solid" d={SHAPES[n]} fill={`url(#ao-g${n})`} />
      <g className="ao-glyph" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {n === 0 ? <path d="M150 268l46-26l46 26l-46 26ZM150 292l46 26l46-26M150 316l46 26l46-26" /> : n === 1 ? <path d="M168 224L140 252L168 280M224 224L252 252L224 280M208 210L184 294" /> : <path d="M196 192c4 38 22 56 60 60c-38 4-56 22-60 60c-4-38-22-56-60-60c38-4 56-22 60-60Z" />}
      </g>
    </svg>
  );
}

/** A thread of brand shapes that grows as it scrolls into view (--g, 0 to 1). */
export function Strand({ n }: { n: number }) {
  const flip = n % 2 ? -1 : 1;
  return (
    <svg className="ao-strand" data-strand="" viewBox="-60 0 120 300" fill="none" aria-hidden="true">
      <defs><linearGradient id={`ao-t${n}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="280"><stop stopColor={SKY} stopOpacity="0" /><stop offset=".5" stopColor={SKY} /><stop offset="1" stopColor={SUN} /></linearGradient></defs>
      <g transform={`scale(${flip} 1)`}>
        <path className="ao-thread" d="M0 0V262" stroke={`url(#ao-t${n})`} strokeWidth="1.6" pathLength={1} />
        <path className="ao-bud" style={{ "--d": 0.35 } as React.CSSProperties} d="M0 178C4 154 18 146 36 146C36 166 24 178 0 178Z" fill={BLUE} />
        <path className="ao-bud" style={{ "--d": 0.5 } as React.CSSProperties} d="M0 208C-4 186-16 178-32 178C-32 196-20 208 0 208Z" fill={SKY} />
        <path className="ao-bud" style={{ "--d": 0.62 } as React.CSSProperties} d="M0 222Q12 222 16 230" stroke={SKY} strokeWidth="1.4" />
        <circle className="ao-bud" style={{ "--d": 0.68 } as React.CSSProperties} cx="17" cy="235" r="5" fill={SUN} />
        <g className="ao-bud" style={{ "--d": 0.8 } as React.CSSProperties}><path d="M0 262a17 17 0 0 1 17 17a17 17 0 0 1-34 0a17 17 0 0 1 17-17Z" fill={SUN} fillOpacity=".25" /><circle cy="279" r="9" fill={SUN} /></g>
      </g>
    </svg>
  );
}

const ICONS = [
  <path key="0" d="M10 2c.8 5 3 7.200 8 8c-5 .8-7.200 3-8 8c-.8-5-3-7.200-8-8c5-.8 7.200-3 8-8Z" />,
  <path key="1" d="M10 2l7 3v5c0 4-3 7-7 8c-4-1-7-4-7-8V5ZM7 10l2.200 2.200L13.500 8" />,
  <path key="2" d="M5 7.500a2.500 2.500 0 1 0-.1 0M15 7.500a2.500 2.500 0 1 0-.1 0M10 17.500a2.500 2.500 0 1 0-.1 0M7.500 5H12.500M6 7.300L8.800 12.700M14 7.300L11.200 12.700" />,
];
export const Icon = ({ n }: { n: number }) => <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[n]}</svg>;

/** The Cystence logo in a round badge; it draws itself on load. */
export function LogoBadge() {
  return (
    <span className="ao-badge" aria-hidden="true">
      <svg viewBox="300 270 640 680" fill="none" strokeWidth="78">
        <path className="ao-mark-c" d="M758.8 367.8A262 262 0 1 0 543.4 840.6" pathLength={1} />
        <path className="ao-mark-c" d="M709.6 836.2A262 262 0 0 0 867.7 675.3" pathLength={1} />
        <path className="ao-mark-y" d="M505 470L632 640V908" pathLength={1} />
        <path className="ao-mark-y ao-mark-sun" d="M632 640L872 352" pathLength={1} />
      </svg>
    </span>
  );
}
