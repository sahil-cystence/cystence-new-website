"use client";

/*
 * Roles block: split header, accordion of roles on the left (open card with a
 * progress underline that auto-advances every 4.6s) and a tinted panel on the
 * right with a floating isometric scene that rebuilds for every role.
 * Below 900px the scene moves inside the open card.
 */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Dictionary } from "@/utils/getDictionary";
import { Glyph } from "../icons";
import "./roles.css";

type T = Dictionary["finardsLite"]["product"]["roles"];
type Role = T["list"][number];

const HUES = ["#6CBEE4", "#40AA4A", "#FAC344", "#6CBEE4"];
const TINTS = ["blue", "green", "yellow"];
const GLYPHS = ["chart", "bank", "receipt", "box", "people"];
const NOTE_GLYPHS = [
  ["doc", "shield"],
  ["sheet", "doc"],
  ["printer", "card"],
  ["truck", "barcode"],
  ["mail", "people"],
];
const DWELL = 4600;

const css = (o: Record<string, string | number>) => o as CSSProperties;

function Tick() {
  return (
    <svg width="9" height="9" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 6.4 5 8.8l4.6-5.3" />
    </svg>
  );
}

function Bars() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#B45309" aria-hidden="true">
      <rect x="6.75" y="13" width="2.5" height="5" rx="1.25" />
      <rect x="10.75" y="10" width="2.5" height="8" rx="1.25" />
      <rect x="14.75" y="7" width="2.5" height="11" rx="1.25" />
    </svg>
  );
}

/* One role's scene. Everything sits on an isometric plane (same 2D matrix as the reference). */
function Scene({ r, i, base, leaving, onGone }: { r: Role; i: number; base: number; leaving?: boolean; onGone?: () => void }) {
  const tint = TINTS[i % 3];
  const s = r.scene;
  const n = s.lines.length;
  const [g1, g2] = NOTE_GLYPHS[i % NOTE_GLYPHS.length];
  return (
    <div
      className={`sy-roles-scene${leaving ? " is-leaving" : ""}`}
      style={css({ "--b": `${base}s` })}
      onAnimationEnd={(e) => {
        if (leaving && e.target === e.currentTarget) onGone?.();
      }}
    >
      <div className="sy-roles-plane" style={{ left: 125, top: 409 }}>
        <div className="sy-roles-slot sy-roles-in-main" style={{ left: 0, top: 0, width: 330, height: 226 }}>
          <div className={`sy-roles-panel sy-roles-${tint}`}>
            <div className="sy-roles-head">
              <span className="sy-roles-tile">
                <Glyph name={GLYPHS[i % GLYPHS.length]} color="#2e2926" size={15} />
              </span>
              <span className="sy-roles-headtext">
                <b>{s.main}</b>
                <span>{s.mainMeta}</span>
              </span>
              <span className="sy-roles-count">
                <span className="sy-roles-turn">
                  <span className="sy-roles-turn-from">1/{n}</span>
                  <span className="sy-roles-turn-to">
                    {n}/{n}
                  </span>
                </span>
              </span>
            </div>
            <div className="sy-roles-checks">
              {s.lines.map((l, j) => (
                <div key={l} className="sy-roles-check" style={css({ "--j": j })}>
                  <span className="sy-roles-tick">
                    <span className={`sy-roles-tick-on${j === 0 ? " is-on" : ""}`} style={css({ "--t": `${1.9 + (j - 1) * 0.35}s` })}>
                      <Tick />
                    </span>
                  </span>
                  <span className="sy-roles-checktext">{l}</span>
                  <i className="sy-roles-checkdot" style={{ background: HUES[j] }} />
                </div>
              ))}
            </div>
            <div className="sy-roles-foot">
              <span className="sy-roles-btn">{s.action}</span>
              <span className="sy-roles-meta">{r.items[0][0]}</span>
            </div>
          </div>
        </div>

        <div className="sy-roles-shadow" style={css({ left: -6, top: -112, width: 300, height: 90, "--sd": "1.55s" })} />
        <div className="sy-roles-slot sy-roles-in-task" style={{ left: 20.94, top: -139, width: 300, height: 90 }}>
          <div className={`sy-roles-panel sy-roles-${tint} sy-roles-lifted sy-roles-float1 sy-roles-task`}>
            <span className="sy-roles-tasktitle">{s.pill1}</span>
            <div className="sy-roles-chips">
              <span style={css({ "--c": "0.95s" })}>
                <span className="sy-roles-urgency">
                  <Bars />
                </span>
              </span>
              <span style={css({ "--c": "1.02s" })}>
                <span className="sy-roles-source">
                  <span className="sy-roles-sourcetile">
                    <Glyph name={GLYPHS[i % GLYPHS.length]} color="#2e2926" size={11} />
                  </span>
                  {r.name}
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="sy-roles-shadow" style={css({ left: 340, top: -30, width: 220, height: 42, "--sd": "1.9s" })} />
        <div className="sy-roles-slot sy-roles-in-note1" style={{ left: 361.55, top: -51.6, height: 42 }}>
          <div className={`sy-roles-panel sy-roles-${tint} sy-roles-lifted sy-roles-float2 sy-roles-note`}>
            <span className="sy-roles-noteicon">
              <Glyph name={g1} color="#2e2926" size={13} />
            </span>
            <span className="sy-roles-notetext">{s.pill2}</span>
          </div>
        </div>

        <div className="sy-roles-shadow" style={css({ left: 44, top: 252, width: 226, height: 42, "--sd": "2.1s" })} />
        <div className="sy-roles-slot sy-roles-in-note2" style={{ left: 58.37, top: 237.6, height: 42 }}>
          <div className={`sy-roles-panel sy-roles-${tint} sy-roles-lifted sy-roles-float3 sy-roles-note`}>
            <span className="sy-roles-noteicon">
              <Glyph name={g2} color="#2e2926" size={13} />
            </span>
            <span className="sy-roles-notetext">{r.items[3][0]}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Tinted panel with the floor grid and the current (plus the leaving) scene. */
function Visual({ list, open, prev, base, seen, onGone, inline }: { list: Role[]; open: number; prev: number | null; base: number; seen: boolean; onGone: () => void; inline?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => el.style.setProperty("--rz", String(Math.min(1, el.clientWidth / 640))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className={`sy-roles-visual${inline ? " sy-roles-visual-inline" : " sy-roles-visual-side"}`} data-tint={TINTS[open % 3]} aria-hidden="true">
      <div className="sy-roles-stage">
        <div className="sy-roles-floor">
          <div className="sy-roles-plane" style={{ left: 125, top: 409 }}>
            <div className="sy-roles-grid" />
          </div>
        </div>
        {seen && prev !== null && prev !== open && <Scene key={`p${prev}`} r={list[prev]} i={prev} base={0} leaving onGone={onGone} />}
        {seen && <Scene key={`s${open}`} r={list[open]} i={open} base={base} />}
      </div>
    </div>
  );
}

export default function RolesSection({ t }: { t: T }) {
  const list = t.list;
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [seen, setSeen] = useState(false);
  const [turned, setTurned] = useState(false);
  const [hover, setHover] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setSeen(true);
        el.classList.add("in");
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (i: number) => {
    if (i === open) return;
    setPrev(open);
    setOpen(i);
    setTurned(true);
  };
  const base = turned ? 0.16 : 0.6;

  return (
    <section ref={root} id="roles" className="fp-sec sy-roles" aria-labelledby="sy-roles-title">
      <h2 className="sy-roles-title" id="sy-roles-title">
        <span className="sy-roles-ln">
          <span>{t.title1}</span>
        </span>{" "}
        <span className="sy-roles-ln">
          <span style={css({ "--d": "0.06s" })}>{t.title2}</span>
        </span>
      </h2>
      <div className="sy-roles-copy">
        <p className="sy-roles-body">{t.body}</p>
      </div>
      <div className="sy-roles-block" data-turned={turned ? "" : undefined}>
        <ul className="sy-roles-list" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          {list.map((r, i) => {
            const isOpen = i === open;
            const id = `sy-roles-${i}`;
            return (
              <li key={r.name} className="sy-roles-role" data-open={isOpen ? "" : undefined} style={css({ "--d": `${0.12 + i * 0.065}s` })}>
                <h3 className="sy-roles-heading">
                  <button type="button" id={`${id}-head`} className="sy-roles-headbtn" aria-expanded={isOpen} aria-controls={id} onClick={() => go(i)}>
                    <span>{r.name}</span>
                    <span className="sy-roles-sign" aria-hidden="true">
                      <i />
                      <i />
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <span className="sy-roles-wait" aria-hidden="true">
                    <i
                      key={`w${open}`}
                      data-run={seen && !hover && !still ? "" : undefined}
                      style={css({ "--dwell": `${DWELL}ms` })}
                      onAnimationEnd={() => go((open + 1) % list.length)}
                    />
                  </span>
                )}
                <div id={id} className="sy-roles-panelwrap" role="region" aria-labelledby={`${id}-head`} inert={!isOpen}>
                  <div className="sy-roles-inner">
                    <ul className="sy-roles-items">
                      {r.items.map(([title, line], j) => (
                        <li key={title} className="sy-roles-item" style={css({ "--i": j, "--hue": HUES[j] })}>
                          <i className="sy-roles-dot" aria-hidden="true" />
                          <span className="sy-roles-itemtitle">{title}</span>
                          <span className="sy-roles-itemline">{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {isOpen && <Visual inline list={list} open={open} prev={null} base={base} seen={seen} onGone={() => {}} />}
              </li>
            );
          })}
        </ul>
        <Visual list={list} open={open} prev={prev} base={base} seen={seen} onGone={() => setPrev(null)} />
      </div>
    </section>
  );
}
