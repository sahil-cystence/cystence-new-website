"use client";
// Rebuild of Framer's PercentageRangeOverride: a percentage that drifts slightly,
// rolling each digit, followed by a 3x3 shimmering dot grid.
// The digit roll is CSS (.cy-roll-in / .cy-roll-out in site.css): a changed digit slides in while the old one slides out.
import { useEffect, useRef, useState } from "react";

const PHASES = [0.12, 0.48, 0.83, 1.19, 1.56, 1.91, 2.34, 2.71, 3.04];
const P_STYLE = {
  "--framer-text-alignment": "start",
  "--framer-text-color": "var(--token-9a8a3063-6d3f-4c84-bb7a-ce6785df7b69, rgb(0, 76, 118))",
} as React.CSSProperties;

function Char({ c }: { c: string }) {
  return (
    <div className="framer-1luffbg" data-framer-component-type="RichTextContainer" style={{ width: "auto", minWidth: 0, display: "inline-block", whiteSpace: "pre", transform: "none" }}>
      <p className="framer-text framer-styles-preset-107rn6f" data-styles-preset="a0kqztpkD" dir="auto" style={P_STYLE}>{c}</p>
    </div>
  );
}

export default function PercentageTicker({ value = 56.002 }: { value?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [{ val, prev, dir }, setV] = useState({ val: value, prev: value, dir: 1 });
  const [phase, setPhase] = useState(0);
  const last = useRef(value);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let raf = 0, prev = 0, t = 0, p = 0;
    const step = (now: number) => {
      if (!prev) prev = now;
      const dt = Math.min(64, now - prev) / 1000;
      prev = now;
      t += dt;
      p += dt * 1.05;
      const v = Math.round((value + Math.sin(t * Math.PI * 2 * 0.08) * 0.006) * 1000) / 1000;
      if (v !== last.current) { setV({ val: v, prev: last.current, dir: v > last.current ? 1 : -1 }); last.current = v; }
      setPhase(p);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  const text = `${val.toFixed(3)}%`;
  const old = `${prev.toFixed(3)}%`;
  // numbers always read left to right, also on RTL pages
  return (
    <div ref={ref} dir="ltr" style={{ display: "inline-flex", alignItems: "center", verticalAlign: "middle" }}>
      <span style={{ display: "inline-block", verticalAlign: "middle" }}>
        <span style={{ display: "inline-flex", alignItems: "baseline", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", lineHeight: 1.15, minWidth: "8.5ch" }}>
          {text.split("").map((c, i) => (
            <span key={i} style={{ position: "relative", display: "inline-block", "--d": dir } as React.CSSProperties}>
              {old[i] !== c && old[i] ? <span key={old[i] + c} className="cy-roll-out"><Char c={old[i]} /></span> : null}
              <span key={c} className={old[i] !== c ? "cy-roll-in" : undefined} style={{ display: "inline-block" }}>
                <Char c={c} />
              </span>
            </span>
          ))}
        </span>
      </span>
      <span style={{ display: "inline-grid", gridTemplateColumns: "repeat(3, 2px)", gridTemplateRows: "repeat(3, 2px)", gap: "1px", alignItems: "center", justifyItems: "center", marginLeft: "6px", verticalAlign: "middle", lineHeight: 0 }}>
        {PHASES.map((r, n) => {
          const row = Math.floor(n / 3), col = n % 3;
          const a = (Math.sin(phase * 2.2 - r * 1.35) + 1) * 0.5;
          const b = (Math.sin(phase * 3.6 + r * 1.65) + 1) * 0.5;
          const c = (Math.sin(phase * 1.4 + row * 0.55 - col * 0.45) + 1) * 0.5;
          const d = Math.min(1, Math.max(0, 0.15 + a * 0.5 + b * 0.25 + c * 0.1));
          const mix = (x: number, y: number) => Math.round(x + (y - x) * d);
          return (
            <span key={n} style={{ width: 2, height: 2, borderRadius: 999, backgroundColor: `rgb(${mix(189, 249)}, ${mix(189, 115)}, ${mix(189, 22)})`, opacity: 0.6 + d * 0.4, transform: `scale(${0.9 + d * 0.2})`, display: "inline-block", minWidth: 2, minHeight: 2, maxWidth: 2, maxHeight: 2, boxSizing: "border-box", flexShrink: 0 }} />
          );
        })}
      </span>
    </div>
  );
}
