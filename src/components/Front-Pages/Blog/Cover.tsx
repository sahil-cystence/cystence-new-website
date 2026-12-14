import type { ReactNode } from "react";
import type { CoverKind } from "@/data/blog/posts";

/*
 * Post cover art: flat colour fields, edge arcs and one isometric UI motif per post, all drawn
 * here in the Cystence palette. viewBox is 3:2 and slices to fit, so key shapes stay inside
 * y 220–580 (the band a 3:1 crop keeps). `.bl-cv-a` / `.bl-cv-b` groups drift on card hover.
 */

const NAVY = "#002233";
const BLUE = "#004d77";
const SKY = "#6aa9cf";
const SUN = "#f5b800";
const WHITE = "#ffffff";
const PALE = "#dfe9f0";

/* An isometric slab centred at (x, y): top rhombus of half-width w plus two side faces of depth d. */
function Slab({ x, y, w = 200, d = 26, top, left, right, children }: { x: number; y: number; w?: number; d?: number; top: string; left: string; right: string; children?: ReactNode }) {
  const h = w * 0.5774; // tan(30deg)
  return (
    <g>
      <polygon points={`${x - w},${y} ${x},${y + h} ${x},${y + h + d} ${x - w},${y + d}`} fill={left} />
      <polygon points={`${x},${y + h} ${x + w},${y} ${x + w},${y + d} ${x},${y + h + d}`} fill={right} />
      <polygon points={`${x},${y - h} ${x + w},${y} ${x},${y + h} ${x - w},${y}`} fill={top} />
      {children ? <g transform={`matrix(0.866 0.5 -0.866 0.5 ${x} ${y - h})`}>{children}</g> : null}
    </g>
  );
}

function Rings({ cx, ys, r, w, color }: { cx: number; ys: number[]; r: number; w: number; color: string }) {
  return (
    <>
      {ys.map((y) => (
        <circle key={y} cx={cx} cy={y} r={r} fill="none" stroke={color} strokeWidth={w} />
      ))}
    </>
  );
}

function Art({ kind }: { kind: CoverKind }) {
  switch (kind) {
    case "invoice":
      return (
        <>
          <rect width="1200" height="800" fill={NAVY} />
          <g className="bl-cv-b">
            <Rings cx={1200} ys={[110, 400, 690]} r={150} w={86} color={BLUE} />
          </g>
          <g className="bl-cv-a">
            {/* invoice sheet lying in iso space; the plane's local units are px on the sheet */}
            <g transform="matrix(0.866 0.5 -0.866 0.5 560 170)">
              <rect x="18" y="18" width="300" height="400" rx="14" fill={BLUE} />
              <rect width="300" height="400" rx="14" fill={WHITE} />
              <rect x="28" y="32" width="120" height="16" rx="8" fill={NAVY} />
              <rect x="28" y="62" width="190" height="10" rx="5" fill={PALE} />
              {[110, 140, 170, 200].map((y) => (
                <g key={y}>
                  <rect x="28" y={y} width="150" height="10" rx="5" fill={PALE} />
                  <rect x="218" y={y} width="54" height="10" rx="5" fill={PALE} />
                </g>
              ))}
              <rect x="28" y="240" width="244" height="2" fill={PALE} />
              <rect x="168" y="258" width="104" height="16" rx="8" fill={NAVY} />
              {/* QR */}
              <rect x="28" y="296" width="80" height="80" rx="6" fill={NAVY} />
              {[0, 1, 2, 3].flatMap((r) =>
                [0, 1, 2, 3].map((c) => ((r * 3 + c) % 3 === 0 ? <rect key={`${r}${c}`} x={36 + c * 17} y={304 + r * 17} width="13" height="13" rx="2" fill={SUN} /> : null)),
              )}
              <rect x="126" y="330" width="146" height="46" rx="23" fill={SUN} />
            </g>
          </g>
          <g className="bl-cv-a">
            <circle cx="770" cy="270" r="46" fill={SUN} />
            <path d="M748 270l15 15 30-31" fill="none" stroke={NAVY} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <circle cx="250" cy="560" r="10" fill={SKY} />
          <circle cx="300" cy="560" r="10" fill={SKY} opacity="0.5" />
          <circle cx="350" cy="560" r="10" fill={SKY} opacity="0.25" />
        </>
      );
    case "modules":
      return (
        <>
          <rect width="1200" height="800" fill={BLUE} />
          <g className="bl-cv-b">
            <circle cx="0" cy="800" r="400" fill={SKY} />
            <circle cx="0" cy="800" r="230" fill={BLUE} />
          </g>
          <g className="bl-cv-a">
            <Slab x={700} y={520} top={SKY} left="#3f86b2" right="#2f6f97" />
            <Slab x={700} y={420} top={SUN} left="#d69f00" right="#b78800">
              {[40, 80, 120].map((x, i) => (
                <rect key={x} x={x} y="60" width="26" height={50 + i * 26} rx="6" fill={NAVY} opacity="0.85" />
              ))}
            </Slab>
            <Slab x={700} y={320} top={WHITE} left={PALE} right="#c7d7e2">
              <rect x="34" y="34" width="120" height="14" rx="7" fill={NAVY} />
              <rect x="34" y="66" width="160" height="10" rx="5" fill={PALE} />
              <rect x="34" y="88" width="130" height="10" rx="5" fill={PALE} />
              <circle cx="180" cy="160" r="26" fill={SKY} />
            </Slab>
          </g>
          <rect x="980" y="230" width="70" height="70" rx="20" fill={NAVY} />
          <rect x="1070" y="230" width="70" height="70" rx="35" fill={SUN} />
        </>
      );
    case "branches": {
      const nodes = [
        [330, 300],
        [420, 560],
        [880, 270],
        [960, 520],
        [640, 640],
      ];
      return (
        <>
          <rect className="bl-cv-light" width="1200" height="800" fill="#f5f3f2" />
          <g className="bl-cv-b">
            <circle cx="0" cy="0" r="260" fill="none" stroke={SKY} strokeWidth="70" opacity="0.45" />
          </g>
          {nodes.map(([x, y]) => (
            <line key={`${x}`} x1="640" y1="400" x2={x} y2={y} stroke={BLUE} strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
          ))}
          <g className="bl-cv-a">
            <Slab x={640} y={390} w={150} d={22} top={NAVY} left="#00131d" right="#001a27">
              <rect x="40" y="40" width="70" height="70" rx="12" fill={SUN} />
              <rect x="130" y="40" width="40" height="70" rx="10" fill={SKY} />
              <rect x="40" y="130" width="130" height="40" rx="10" fill={BLUE} />
            </Slab>
          </g>
          <g className="bl-cv-b">
            <path d="M290 340a40 40 0 0 1 80 0z" fill={NAVY} />
            <circle cx="420" cy="560" r="34" fill={SUN} />
            <rect x="848" y="238" width="64" height="64" rx="18" fill={SKY} />
            <path d="M926 486h34a34 34 0 0 1 34 34v0a34 34 0 0 1-34 34v0a34 34 0 0 1-34-34z" fill={BLUE} />
            <circle cx="640" cy="640" r="26" fill={NAVY} />
          </g>
        </>
      );
    }
    case "nova":
      return (
        <>
          <rect width="1200" height="800" fill={SKY} />
          <g className="bl-cv-b">
            <circle cx="1200" cy="400" r="330" fill={NAVY} />
            <circle cx="1200" cy="400" r="190" fill={SKY} />
          </g>
          <g className="bl-cv-a">
            {Array.from({ length: 12 }, (_, i) => {
              const c = i % 4;
              const r = Math.floor(i / 4);
              const fill = i === 5 ? SUN : i === 2 || i === 9 ? WHITE : r === 1 ? BLUE : NAVY;
              return <rect key={i} x={250 + c * 118} y={240 + r * 118} width="96" height="96" rx={i % 3 === 0 ? 48 : 22} fill={fill} />;
            })}
          </g>
          <rect x="250" y="600" width="450" height="12" rx="6" fill={NAVY} opacity="0.25" />
          <rect x="250" y="600" width="230" height="12" rx="6" fill={NAVY} />
        </>
      );
    case "lock":
      return (
        <>
          <rect width="1200" height="800" fill={NAVY} />
          <pattern id="bl-dots" width="36" height="36" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" fill={BLUE} />
          </pattern>
          <rect width="1200" height="800" fill="url(#bl-dots)" />
          <g className="bl-cv-b">
            {[120, 200, 280].map((r) => (
              <path key={r} d={`M${760 + r * 0.6} ${400 - r * 0.8}a${r} ${r} 0 0 1 0 ${r * 1.6}`} fill="none" stroke={SKY} strokeWidth="18" strokeLinecap="round" opacity={1 - r / 400} />
            ))}
          </g>
          <g className="bl-cv-a">
            <path d="M500 370v-60a100 100 0 0 1 200 0v60" fill="none" stroke={SKY} strokeWidth="36" />
            <rect x="440" y="350" width="320" height="230" rx="34" fill={SUN} />
            <circle cx="600" cy="445" r="30" fill={NAVY} />
            <rect x="586" y="455" width="28" height="70" rx="14" fill={NAVY} />
          </g>
          <circle cx="250" cy="250" r="16" fill={SUN} />
          <rect x="220" y="520" width="80" height="80" rx="24" fill={BLUE} />
        </>
      );
    case "audit":
      return (
        <>
          <rect width="1200" height="800" fill={SUN} />
          <g className="bl-cv-b">
            <circle cx="0" cy="0" r="300" fill={NAVY} />
            <circle cx="0" cy="0" r="160" fill={SUN} />
          </g>
          <g className="bl-cv-a">
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(${330 + i * 18} ${250 + i * 82})`}>
                <rect width="440" height="62" rx="16" fill={WHITE} opacity={1 - i * 0.12} />
                <circle cx="31" cy="31" r="15" fill={[NAVY, BLUE, SKY, NAVY][i]} />
                <rect x="62" y="20" width={150 - i * 18} height="10" rx="5" fill={NAVY} />
                <rect x="62" y="36" width={210 - i * 22} height="8" rx="4" fill={PALE} />
                <rect x="360" y="22" width="56" height="18" rx="9" fill={i === 0 ? SUN : PALE} />
              </g>
            ))}
          </g>
          <g className="bl-cv-b">
            <path d="M930 250l120 44v96c0 82-54 140-120 164-66-24-120-82-120-164v-96z" fill={NAVY} />
            <path d="M884 398l32 32 62-64" fill="none" stroke={SUN} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </>
      );
  }
}

export default function Cover({ kind, className }: { kind: CoverKind; className?: string }) {
  return (
    <svg className={`bl-cv ${className ?? ""}`} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <Art kind={kind} />
    </svg>
  );
}
