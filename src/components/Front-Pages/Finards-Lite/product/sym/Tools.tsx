"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { Dictionary } from "@/utils/getDictionary";
import { Glyph, Mark } from "../icons";
import "./tools.css";

type T = Dictionary["finardsLite"]["product"]["tools"];

const v = (o: Record<string, string | number>) => o as CSSProperties;

/* glyph + tint per tile label (same order as dict tiles) */
const LOOK: [string, string, string][] = [
  ["bank", "#2f95c6", "#e2f2f9"],
  ["sheet", "#40aa4a", "#e2f9e9"],
  ["shield", "#205525", "#e6f3e7"],
  ["doc", "#2f95c6", "#e2f2f9"],
  ["doc", "#b4821a", "#f9f2e2"],
  ["barcode", "#2e2926", "#edecea"],
  ["printer", "#2e2926", "#edecea"],
  ["mail", "#e2574c", "#fbe7e5"],
  ["chat", "#40aa4a", "#e2f9e9"],
  ["code", "#2e2926", "#edecea"],
  ["upload", "#2f95c6", "#e2f2f9"],
  ["cloud", "#2f95c6", "#e2f2f9"],
  ["card", "#b4821a", "#f9f2e2"],
  ["truck", "#e2574c", "#fbe7e5"],
  ["chip", "#8a6a00", "#fcf1d8"],
];

/* Symmetry's tile anchors: [x, y, z-index, delay, extra(off-card)] */
type Pos = [number, number, number, number, boolean];
const BAND1: Pos[] = [
  [204.917, -334.157, 1, 0.45, true],
  [304.534, -267.251, 2, 0.45, true],
  [404.15, -200.344, 3, 0.45, true],
  [503.767, -133.437, 4, 0.45, true],
  [603.383, -66.531, 5, 0.45, true],
  [703, 0.376, 6, 0.45, false],
  [802.617, 67.283, 7, 0.6, false],
  [902.233, 134.189, 8, 0.75, false],
  [1001.85, 201.096, 9, 0.9, false],
  [1101.466, 268.003, 10, 1.05, false],
  [1201.083, 334.909, 11, 1.2, false],
  [1300.7, 401.816, 12, 1.35, false],
];
const BAND2: Pos[] = [
  [1273.933, 546.629, 113, 1.575, false],
  [1174.316, 479.723, 112, 1.5, false],
  [1074.7, 412.816, 111, 1.425, false],
  [975.083, 345.909, 110, 1.275, false],
  [875.466, 279.003, 109, 1.125, false],
  [775.85, 212.096, 108, 0.975, false],
  [676.233, 145.189, 107, 0.825, false],
  [377.383, -55.531, 104, 0.45, true],
  [277.767, -122.437, 103, 0.45, true],
  [178.15, -189.344, 102, 0.45, true],
  [78.534, -256.251, 101, 0.45, true],
  [-21.083, -323.157, 100, 0.45, true],
];
/* which dict tile sits on each anchor: visible lanes read top-down, last tile ("soon") goes off-card */
const MAP1 = [14, 10, 11, 12, 13, 0, 2, 4, 6, 8, 10, 12];
const MAP2 = [13, 11, 9, 7, 5, 3, 1, 14, 9, 7, 5, 3];

function Tile({ p, i, name, soon }: { p: Pos; i: number; name: string; soon: boolean }) {
  const [x, y, z, d, extra] = p;
  const [g, color, tint] = LOOK[i];
  return (
    <div className={`sy-tools-tile${soon ? " soon" : ""}`} data-extra={extra ? "" : undefined} style={v({ transform: `translate(${x}px, ${y}px)`, zIndex: z, "--d": `${d}s` })}>
      <div className="sy-tools-shade">
        <div className="sy-tools-shadelift">
          <div className="sy-tools-plane sy-tools-cast" />
        </div>
      </div>
      <div className="sy-tools-land">
        <div className="sy-tools-lift">
          <div className="sy-tools-plane sy-tools-face">
            <i className="sy-tools-mark" style={v({ "--tint": tint })}>
              <Glyph name={g} color={color} size={20} />
            </i>
            <span>{name}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Tools({ t }: { t: T }) {
  const root = useRef<HTMLElement>(null);
  const last = t.tiles.length - 1;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const stage = el.querySelector<HTMLElement>(".sy-tools-stage")!;
    const fit = () => {
      const card = el.querySelector<HTMLElement>(".sy-tools-card")!;
      const cw = card.clientWidth;
      stage.style.setProperty("--cw", String(cw));
    };
    fit();
    window.addEventListener("resize", fit);
    let tm = 0;
    const io = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        el.setAttribute("data-in", "");
        stage.classList.add("sy-tools-in");
        tm = window.setTimeout(() => stage.setAttribute("data-drift", ""), 2800);
      },
      { threshold: 0.3 },
    );
    io.observe(el);

    /* scroll-driven drift: lane 1 slides down-right, lane 2 up-left, eased toward the scroll target */
    const bands = [...el.querySelectorAll<HTMLElement>(".sy-tools-band")];
    const card = el.querySelector<HTMLElement>(".sy-tools-card")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cur = NaN;
    let raf = 0;
    const target = () => 0.148 * (window.innerHeight + 90 - card.getBoundingClientRect().top);
    const paint = () => {
      bands[0].style.transform = `translate(${cur}px, ${cur * 0.6717}px)`;
      bands[1].style.transform = `translate(${-cur}px, ${-cur * 0.6717}px)`;
    };
    const tick = () => {
      raf = 0;
      const to = target();
      cur = Number.isNaN(cur) ? to : cur + (to - cur) * 0.14;
      paint();
      if (Math.abs(to - cur) > 0.05) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    if (!still) {
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    return () => {
      io.disconnect();
      clearTimeout(tm);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", fit);
    };
  }, []);

  return (
    <section id="integrations" className="fp-sec sy-tools" ref={root} aria-labelledby="sy-tools-title">
      <div className="sy-tools-card">
        <div className="sy-tools-stage" aria-hidden="true">
          <div className="sy-tools-frame">
            <div className="sy-tools-grid">
              <i />
            </div>
            <div className="sy-tools-band">
              {BAND1.map((p, k) => (
                <Tile key={k} p={p} i={MAP1[k]} name={t.tiles[MAP1[k]]} soon={MAP1[k] === last} />
              ))}
            </div>
            <div className="sy-tools-band">
              {BAND2.map((p, k) => (
                <Tile key={k} p={p} i={MAP2[k]} name={t.tiles[MAP2[k]]} soon={MAP2[k] === last} />
              ))}
            </div>
          </div>
        </div>
        <h2 id="sy-tools-title" className="sy-tools-title">
          <span className="sy-tools-first">
            <span className="sy-tools-chip">
              <span className="sy-tools-leaf" aria-hidden="true">
                <Mark color="#004d77" size={34} />
              </span>
              <span className="sy-tools-clip sy-tools-sym">
                <span>{t.name}</span>
              </span>
            </span>{" "}
            <span className="sy-tools-clip sy-tools-follows">
              <span style={v({ "--d": "0.15s" })}>{t.line1}</span>
            </span>
          </span>{" "}
          <span className="sy-tools-clip">
            <span style={v({ "--d": "0.25s" })}>{t.line2}</span>
          </span>{" "}
          <span className="sy-tools-clip">
            <span style={v({ "--d": "0.35s" })}>{t.line3}</span>
          </span>
        </h2>
        <p className="sy-tools-body">{t.body}</p>
      </div>
    </section>
  );
}
