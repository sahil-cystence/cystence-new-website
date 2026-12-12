"use client";

/*
 * Security block: dark 1300x800 panel, floating layered shield with the Cystence
 * mark, circuit lines that draw outward on reveal, centred heading, sub and four
 * columns. Reveal uses the page's `in` class ([data-rv]); everything else is CSS.
 */
import { useEffect, useRef, type CSSProperties } from "react";
import type { Dictionary } from "@/utils/getDictionary";
import { Mark } from "../icons";
import "./security.css";

type T = Dictionary["finardsLite"]["product"]["security"];

const css = (o: Record<string, string | number>) => o as CSSProperties;

/* Circuit geometry (panel px): vertical run up from the bend, then a diagonal out to the edge. */
const CX = 651.9;
const RUNS: { top: number; x: number; bend: number; ex: number; ey: number }[] = [
  { x: 725.9, top: 368, bend: 383, ex: 771.7, ey: 485.8 },
  { x: 773.6, top: 307, bend: 365, ex: 884.4, ey: 484.7 },
  { x: 833.5, top: 197, bend: 350, ex: 1004.1, ey: 484.7 },
  { x: 884.6, top: 162, bend: 337, ex: 1125, ey: 484.6 },
  { x: 918.1, top: 119, bend: 320, ex: 1216.9, ey: 475.3 },
  { x: 956.9, top: 115, bend: 310, ex: 1231.9, ey: 425 },
  { x: 991.4, top: 119, bend: 292, ex: 1240.8, ey: 384.8 },
];

function run(r: (typeof RUNS)[number], side: 1 | -1) {
  const m = (x: number) => +(side === 1 ? x : 2 * CX - x).toFixed(2);
  const dx = r.ex - r.x;
  const dy = r.ey - r.bend;
  const len = Math.hypot(dx, dy);
  const k = Math.min(16, r.bend - r.top);
  const px = r.x + (dx / len) * k;
  const py = r.bend + (dy / len) * k;
  return {
    d: `M${m(r.ex)} ${r.ey}L${m(px)} ${py.toFixed(2)}Q${m(r.x)} ${r.bend} ${m(r.x)} ${r.bend - k}V${r.top}`,
    g: { x1: m(r.ex), y1: r.ey, x2: m(r.x), y2: r.top },
  };
}

/* Shield outline (pointed top, shoulders, straight sides, long taper), drawn in a 252x310 box. */
const SHIELD = "M126 4 Q131 2 136 4 L236 41 Q248 46 248 58 V176 Q248 188 240 197 L136 300 Q126 309 116 300 L12 197 Q4 188 4 176 V58 Q4 46 16 41 L116 4 Q121 2 126 4 Z";

export default function Security({ t }: { t: T }) {
  const root = useRef<HTMLElement>(null);
  /* below 1200px the 1300x480 art is zoomed to the panel width (same formula as the reference) */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const fit = () => {
      const vw = window.innerWidth;
      const z = vw >= 1200 ? 1 : vw >= 768 ? Math.min(1, (Math.min(vw, 1199) - 80) / 820) : (vw - 40) / 571;
      el.style.setProperty("--z", String(z));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  const paths = RUNS.flatMap((r, i) => [
    { ...run(r, 1), i, k: `r${i}` },
    { ...run(r, -1), i, k: `l${i}` },
  ]);
  return (
    <section ref={root} id="security" className="fp-sec sy-security" aria-labelledby="sy-security-title" data-rv>
      <div className="sy-security-frame">
        <div className="sy-security-panel">
          <div className="sy-security-art">
            <div className="sy-security-lines" aria-hidden="true">
              <svg viewBox="0 0 1300 800" width="1300" height="800" fill="none">
                <defs>
                  <linearGradient id="sy-security-spine" x1="0" y1="341" x2="0" y2="486" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#F5F3F2" stopOpacity="0" />
                    <stop offset="1" stopColor="#F5F3F2" stopOpacity="0.06" />
                  </linearGradient>
                  {paths.map((p) => (
                    <linearGradient key={p.k} id={`sy-security-g${p.k}`} {...p.g} gradientUnits="userSpaceOnUse">
                      <stop stopColor="#F5F3F2" stopOpacity="0.14" />
                      <stop offset="0.3" stopColor="#F5F3F2" stopOpacity="0.15" />
                      <stop offset="1" stopColor="#F5F3F2" stopOpacity="0" />
                    </linearGradient>
                  ))}
                  {/* lit state: same runs, brighter toward the shield */}
                  {paths.map((p) => (
                    <linearGradient key={`b${p.k}`} id={`sy-security-b${p.k}`} {...p.g} gradientUnits="userSpaceOnUse">
                      <stop stopColor="#cfe6f5" stopOpacity="0.08" />
                      <stop offset="0.55" stopColor="#cfe6f5" stopOpacity="0.4" />
                      <stop offset="1" stopColor="#e9f4fb" stopOpacity="0.75" />
                    </linearGradient>
                  ))}
                </defs>
                <path className="sy-security-draw" d={`M${CX} 485.8V341.3`} stroke="url(#sy-security-spine)" strokeWidth="1.57" pathLength={1} style={css({ "--delay": "0.1s", "--dur": "1.1s", "--i": 0 })} />
                {/* on reveal the wires light up and pulses run into the shield */}
                <path className="sy-security-lit" d={`M${CX} 485.8V341.3`} stroke="#cfe6f5" strokeOpacity="0.45" strokeWidth="1.57" />
                {paths.map((p) => (
                  <path key={`b${p.k}`} className="sy-security-lit" d={p.d} stroke={`url(#sy-security-b${p.k})`} strokeWidth="1.57" style={css({ "--i": p.i })} />
                ))}
                <g className="sy-security-pulses">
                  {paths.map((p) => (
                    <path key={`p${p.k}`} className="sy-security-pulse" d={p.d} pathLength={1} style={css({ "--i": p.i })} />
                  ))}
                </g>
                {paths.map((p) => (
                  <path key={p.k} className="sy-security-draw" d={p.d} stroke={`url(#sy-security-g${p.k})`} strokeWidth="1.57" pathLength={1} style={css({ "--i": p.i })} />
                ))}
              </svg>
            </div>
            <div className="sy-security-stage" aria-hidden="true">
              <div className="sy-security-float" style={css({ "--amp": "3px" })}>
                <div className="sy-security-fill sy-security-f1">
                  <svg className="sy-security-outer" viewBox="0 0 252 310" width="252" height="310">
                    <defs>
                      <linearGradient id="sy-security-og" x1="0" y1="0" x2="0" y2="1">
                        <stop stopColor="#3d3835" />
                        <stop offset="1" stopColor="#332e2b" />
                      </linearGradient>
                    </defs>
                    <path d={SHIELD} fill="url(#sy-security-og)" stroke="rgba(245,243,242,0.07)" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
              <div className="sy-security-float" style={css({ "--amp": "4px" })}>
                <div className="sy-security-fill sy-security-f2">
                  <svg className="sy-security-inner" viewBox="0 0 252 310" width="188" height="237" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="sy-security-ig" x1="0" y1="0" x2="0.3" y2="1">
                        <stop stopColor="#4a4542" />
                        <stop offset="1" stopColor="#3a3532" />
                      </linearGradient>
                      <linearGradient id="sy-security-is" x1="0" y1="0" x2="1" y2="1">
                        <stop stopColor="rgba(245,243,242,0.28)" />
                        <stop offset="0.5" stopColor="rgba(245,243,242,0.1)" />
                        <stop offset="1" stopColor="rgba(245,243,242,0.22)" />
                      </linearGradient>
                    </defs>
                    <path d={SHIELD} fill="url(#sy-security-ig)" stroke="url(#sy-security-is)" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
                  </svg>
                </div>
              </div>
              <div className="sy-security-float sy-security-glow" style={css({ "--amp": "4px" })}>
                <div className="sy-security-fill sy-security-f3">
                  <i className="sy-security-glow-a" />
                  <i className="sy-security-glow-b" />
                </div>
              </div>
              <div className="sy-security-float" style={css({ "--amp": "5px" })}>
                <div className="sy-security-fill sy-security-f4">
                  <span className="sy-security-mark">
                    <Mark size={84} />
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="sy-security-grain" />
          <div className="sy-security-copy">
            <h2 id="sy-security-title" className="sy-security-h2">
              <span className="sy-security-ln">
                <span>{t.title}</span>
              </span>
            </h2>
            <div className="sy-security-subrow">
              <p className="sy-security-sub">{t.sub}</p>
            </div>
          </div>
          <ul className="sy-security-columns">
            {t.points.map(([h, p], i) => (
              <li key={h} className="sy-security-column">
                <div className="sy-security-colbody" style={css({ "--d": `${1.36 + i * 0.09}s` })}>
                  <h3 className="sy-security-title">{h}</h3>
                  <p className="sy-security-body">{p}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
