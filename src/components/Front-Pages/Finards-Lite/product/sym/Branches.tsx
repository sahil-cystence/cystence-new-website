"use client";

/*
 * Multi-branch block: badge + split header, then one light card with an isometric
 * scene on the left (four branch tiles with name pills around a centre chip) and
 * four points on the right. Reveal uses the page's `in` class ([data-rv]).
 */
import { useEffect, useRef, type CSSProperties } from "react";
import type { Dictionary } from "@/utils/getDictionary";
import "./branches.css";

type T = Dictionary["finardsLite"]["product"]["branches"];

const css = (o: Record<string, string | number>) => o as CSSProperties;

/* tile order: top-left leaf, top-right disc, bottom-right leaf, bottom-left disc (plane coords) */
const TILES = [
  { cls: "leaf-a", x: -91, y: -91, mx: "-17px", my: "0px", d: 0.48, pill: [-164, -91], phase: "0s" },
  { cls: "disc-g", x: 91, y: -91, mx: "0px", my: "-4.7px", d: 0.35, pill: [183, -93], phase: "-2.255s" },
  { cls: "leaf-b", x: 91, y: 91, mx: "17px", my: "0px", d: 0.535, pill: [172, 85], phase: "-4.51s" },
  { cls: "disc-y", x: -91, y: 91, mx: "0px", my: "4.7px", d: 0.63, pill: [-165, 94], phase: "-6.765s" },
];
const DOTS = ["#6CBEE4", "#FAC344", "#6CBEE4", "#40AA4A"];
const ICONS = ["leafL", "yellow", "green", "leafR"];

export default function Branches({ t }: { t: T }) {
  const card = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth;
      const vw = window.innerWidth;
      if (vw >= 1200) {
        el.style.removeProperty("--s");
        el.style.removeProperty("--oy");
        return;
      }
      const pad = vw < 768 ? 24 : 40;
      const mz = Math.min(1, (w / 2 - pad) / 302);
      el.style.setProperty("--s", String(mz / 0.85));
      el.style.setProperty("--oy", `${257.46 * mz}px`);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section id="multi-branch" className="fp-sec sy-branches" aria-labelledby="sy-branches-title" data-rv>
      <div className="sy-branches-soon">
        <span className="sy-branches-tag">
          <i aria-hidden="true" />
          {t.badge}
        </span>
      </div>
      <h2 id="sy-branches-title" className="sy-branches-title">
        <span className="sy-branches-ln">
          <span>{t.title1}</span>
        </span>{" "}
        <span className="sy-branches-ln">
          <span style={css({ "--d": "0.09s" })}>{t.title2}</span>
        </span>
      </h2>
      <div className="sy-branches-lede">
        <p className="sy-branches-body">{t.body}</p>
      </div>
      <div ref={card} className="sy-branches-card">
        <div className="sy-branches-view" aria-hidden="true">
          <div className="sy-branches-origin">
            <div className="sy-branches-plane">
              {TILES.map((tile, i) => (
                <div key={tile.cls} className="sy-branches-move" style={css({ "--mx": tile.mx, "--my": tile.my, "--td": `${tile.d}s` })}>
                  <div className="sy-branches-iso">
                    <div className={`sy-branches-tile sy-branches-${tile.cls}`} style={{ left: tile.x, top: tile.y }} />
                  </div>
                  <div className="sy-branches-iso">
                    <div className="sy-branches-pillpos" style={{ left: tile.pill[0], top: tile.pill[1] }}>
                      <span className="sy-branches-pill" style={css({ "--phase": tile.phase })}>
                        {t.labels[i]}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              <div className="sy-branches-centre">
                <div className="sy-branches-iso">
                  <div className="sy-branches-chip">
                    <span className="sy-branches-chiptext">
                      <b>{t.center}</b>
                      <span>{t.centerMeta}</span>
                    </span>
                    <span className="sy-branches-dots">
                      {DOTS.map((c, j) => (
                        <i key={j} style={css({ "--hue": c, "--at": `${-0.2 - j * 0.16}s` })} />
                      ))}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="sy-branches-points">
          {t.points.map(([h, p], i) => (
            <div key={h} className="sy-branches-point" style={css({ "--d": `${[0.22, 0.25, 0.32, 0.4][i]}s` })}>
              <i className={`sy-branches-icon sy-branches-${ICONS[i]}`} aria-hidden="true" />
              <h3 className="sy-branches-pointtitle">{h}</h3>
              <p className="sy-branches-pointbody">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
