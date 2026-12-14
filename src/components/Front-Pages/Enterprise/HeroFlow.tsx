"use client";

import { useRef } from "react";
import Icon, { type IconName } from "./Icons";
import { useFitScale, useInView, usePrefersReducedMotion, useTimeline } from "./useStage";

export type FlowCopy = {
  sources: string[];
  checks: string[];
  review: string;
  reviewMeta: string[];
  risks: string[];
  approver: string;
  approverName: string;
  approverRole: string;
  posted: string;
  lines: string[];
  more: string;
};

/*
 * Hero storyboard on a fixed 620 x 651 stage, scaled to the panel. Three stations play in turn
 * and the camera pans between them: documents -> checks -> approval card, then posted documents
 * with their ledger lines, then the modules they update. Loops every 15 s.
 */
const T = [300, 550, 800, 1200, 1600, 2100, 2600, 2900, 3300, 3700, 4100, 4500, 6800, 7400, 8100, 8800, 9700, 11800, 13600];
const LOOP = 14400;
const MODS: IconName[] = ["ledger", "pie", "cart", "box", "shelf", "gear", "badge", "people"];

export default function HeroFlow({ t }: { t: FlowCopy }) {
  const wrap = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const inView = useInView(wrap);
  const s = useTimeline(T, LOOP, inView, reduce, 12);
  const scale = useFitScale(wrap, 620);
  const on = (a: number, b = 99) => (s >= a && s < b ? " on" : "");
  const sceneA = s >= 13 ? " post" : "";
  const sceneB = s < 13 ? " pre" : s >= 18 ? " post" : "";
  const sceneC = s >= 18 ? " pan" : "";
  const fadeAll = s >= 19 ? " gone" : "";
  const srcY = [193, 317, 431];
  const cardY = [120, 285, 450];
  return (
    <div className="nv-flow" ref={wrap} aria-hidden="true">
      <div className={`nv-stage${fadeAll}${s === 0 ? " reset" : ""}`} style={{ transform: `scale(${scale})` }}>
        {/* ---- station A ---- */}
        <div className={`nv-scene${sceneA}`}>
          <svg className="nv-wires" width="620" height="651" viewBox="0 0 620 651">
            <path className={`nv-wire${on(4)}`} pathLength={1} d="M198 213H228Q248 213 248 233V317Q248 337 268 337H300" />
            <path className={`nv-wire${on(4)}`} pathLength={1} d="M198 337H300" />
            <path className={`nv-wire${on(4)}`} pathLength={1} d="M198 451H228Q248 451 248 431V357Q248 337 268 337" />
          </svg>
          {t.sources.map((x, i) => (
            <div key={x} className={`nv-src${on(i + 1)}`} style={{ top: srcY[i] }}>
              <span className="nv-src-ic">
                <Icon name="doc" size={12} />
              </span>
              {x}
              <i className="nv-port" />
            </div>
          ))}
          <i className={`nv-port nv-port-j${on(4)}`} style={{ left: 296, top: 333 }} />
          {t.checks.map((x, i) => (
            <div key={x} className={`nv-check${on(5 + i)}`} style={{ top: 127 + i * 37 }}>
              <Icon name="arrow" size={10} />
              <span>{x}</span>
              {s >= 6 + i ? <Icon name="check" size={11} className="nv-check-ok" /> : <i className="nv-spin" />}
            </div>
          ))}
          <div className={`nv-review${on(8)}`}>
            <div className="nv-review-h">
              <span className="nv-review-ic">
                <Icon name="check" size={13} />
              </span>
              {t.review}
            </div>
            <p className="nv-review-meta">
              <Icon name="person" size={9} /> {t.reviewMeta[0]} <em>{t.reviewMeta[1]}</em> <Icon name="flow" size={9} /> {t.reviewMeta[2]}
            </p>
            {t.risks.map((r, i) => (
              <div key={r} className="nv-risk-row">
                <i />
                <b className={`nv-risk nv-risk-${i}${on(9 + i)}`}>{r}</b>
              </div>
            ))}
            <div className={`nv-review-f${on(12)}`}>
              <span>{t.approver}</span>
              <span>
                <b>{t.approverName}</b> {t.approverRole}
              </span>
            </div>
          </div>
        </div>
        {/* ---- station B (+ C: the module column pans to the left) ---- */}
        <div className={`nv-scene${sceneB}`}>
          <svg className="nv-wires" width="620" height="651" viewBox="0 0 620 651">
            <path className={`nv-wire${on(13)}`} pathLength={1} d="M0 337H125" />
            <path className={`nv-wire${on(14)}`} pathLength={1} d="M125 337V194Q125 174 145 174H170" />
            <path className={`nv-wire${on(15)}`} pathLength={1} d="M125 337H170" />
            <path className={`nv-wire${on(16)}`} pathLength={1} d="M125 337V484Q125 504 145 504H170" />
            <path className={`nv-wire${on(17)}`} pathLength={1} d="M430 174H470Q490 174 490 194V317Q490 337 510 337H540M430 337H540M430 504H470Q490 504 490 484V357Q490 337 510 337" />
          </svg>
          <i className={`nv-port${on(13)}`} style={{ left: 121, top: 333 }} />
          {t.sources.map((x, i) => (
            <div key={x} className={`nv-post${on(14 + i)}`} style={{ top: cardY[i] }}>
              <div className="nv-post-h">
                <span className="nv-review-ic nv-sm">
                  <Icon name="check" size={10} />
                </span>
                {x}
                <b>{t.posted}</b>
              </div>
              <code>{t.lines[i]}</code>
            </div>
          ))}
        </div>
        <div className={`nv-mods${on(17)}${sceneC}`}>
          {MODS.map((m) => (
            <span key={m}>
              <Icon name={m} size={14} />
            </span>
          ))}
          <em>{t.more}</em>
        </div>
      </div>
    </div>
  );
}
