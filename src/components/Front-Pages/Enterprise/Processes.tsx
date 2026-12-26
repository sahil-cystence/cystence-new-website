"use client";

import { useRef, useState, type CSSProperties } from "react";
import { uiLabels } from "@/config/uiLabels";
import Icon, { type IconName } from "./Icons";
import { useInView, usePrefersReducedMotion } from "./useStage";

type Item = { id: string; tab: string; big: string; caption: string; text: string; modules: string[] };
type Copy = { eyebrow: string; title: string; items: Item[]; cta: string };

const DUR = 9000;
const MOD_ICON: Record<string, IconName> = {
  "Materials Management": "box",
  "Financial Accounting": "ledger",
  "Sales & Distribution": "cart",
  "Warehouse Management": "shelf",
  Controlling: "pie",
};
const CHIP = ["#004d77", "#f5b800", "#6aa9cf"];

/*
 * Auto-advancing process tabs. The active tab fills with a dark bar over its 9 s (its label is
 * duplicated in white inside the bar so the text inverts as the bar passes); the panel's big code
 * rolls in letter by letter. Hover, keyboard focus or scrolling away pauses the bar; its end advances the tab.
 * A mouse click also focuses the tab, but only keyboard focus (:focus-visible) pauses: otherwise the
 * focus a click leaves behind kept the bar frozen until the user clicked somewhere else.
 */
export default function Processes({ t, lang }: { t: Copy; lang: string }) {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = usePrefersReducedMotion();
  const run = inView && !paused && !reduce;
  const n = t.items.length;

  const it = t.items[cur];
  return (
    <div className="nv-proc" ref={ref} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="nv-frame nv-proc-tabs" role="tablist" data-nv-rv="">
        <button type="button" className="nv-proc-arrow" aria-label={uiLabels(lang).prev} onClick={() => setCur((cur + n - 1) % n)}>
          <Icon name="chev" size={18} style={{ transform: "scaleX(-1)" }} />
        </button>
        {t.items.map((x, i) => (
          <button key={x.id} type="button" role="tab" aria-selected={i === cur} id={`nv-proc-${x.id}`} aria-controls="nv-proc-panel" className={`nv-proc-tab${i === cur ? " is-on" : ""}`} onClick={() => setCur(i)}>
            <span dir="auto">{x.tab}</span>
            {i === cur && (
              <span className={`nv-proc-fill${run ? "" : " hold"}`} style={{ "--dur": `${DUR}ms` } as CSSProperties} aria-hidden="true" onAnimationEnd={() => !reduce && setCur((c) => (c + 1) % n)}>
                <span>{x.tab}</span>
              </span>
            )}
          </button>
        ))}
        <button type="button" className="nv-proc-arrow" aria-label={uiLabels(lang).next} onClick={() => setCur((cur + 1) % n)}>
          <Icon name="chev" size={18} />
        </button>
      </div>
      <div className="nv-frame nv-proc-panel" id="nv-proc-panel" role="tabpanel" aria-labelledby={`nv-proc-${it.id}`} data-nv-rv="">
        <div className="nv-proc-art" key={`a-${it.id}`}>
          <svg className="nv-stairs nv-stairs-soft" viewBox="0 0 695 540" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
            <path d="M695 0v136H559zM695 136v136H559zM695 272v136H559zM695 408v132H563z" />
          </svg>
          <p className="nv-proc-name" dir="auto">
            {it.tab}
          </p>
          <p className="nv-proc-cap" dir="auto">
            {it.caption}
          </p>
          <p className="nv-proc-big" aria-label={it.big}>
            {[...it.big].map((ch, i) => (
              <span key={i} style={{ "--i": i } as CSSProperties} aria-hidden="true">
                <span>{ch}</span>
              </span>
            ))}
          </p>
        </div>
        <div className="nv-proc-copy" key={`c-${it.id}`}>
          <p className="nv-proc-text nv-fx" dir="auto">
            {it.text}
          </p>
          <a className="nv-more nv-fx" style={{ "--d": ".06s" } as CSSProperties} href={`/${lang}/demo`}>
            <span>{t.cta}</span>
            <i>
              <Icon name="chev" size={14} />
            </i>
          </a>
          <ul className="nv-chips">
            {it.modules.map((m, i) => (
              <li key={m} className="nv-fx" style={{ "--d": `${0.12 + i * 0.06}s` } as CSSProperties}>
                <span style={{ background: CHIP[i % CHIP.length] }}>
                  <Icon name={MOD_ICON[m] ?? "ledger"} size={16} />
                </span>
                <span dir="auto">{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
