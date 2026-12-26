"use client";

import { useCallback, useMemo, useRef, useState, type CSSProperties } from "react";
import { uiLabels } from "@/config/uiLabels";
import Icon, { NovaMark, type IconName } from "./Icons";
import { useFitScale, useInView, usePrefersReducedMotion, useTimeline } from "./useStage";

type Module = { name: string; features: string[] };
type Tab = { id: string; name: string; eyebrow: string; title: string; body: string; link: string; modules: Module[] };
type Copy = { title: string; tabs: Tab[]; cardFeatures: string; learnMore: string };

const TAB_ICONS: IconName[] = ["ledger", "box", "gear"];
const MOD_ICONS: Record<string, IconName[]> = {
  finance: ["ledger", "pie", "route", "chart"],
  supply: ["cart", "box", "shelf", "swap"],
  operations: ["gear", "badge", "wrench", "people"],
};
const ACCENT = ["#004d77", "#002233", "#3f84ad"];

/*
 * Statement + three product-area tabs. Each tab panel pairs copy and a module list with a coloured
 * art panel where a NOVA window builds itself: toolbar drops in, the module card rises, feature
 * rows type in one after another, the view scrolls to the connector, then it hands over to the
 * next module in the list.
 */
export default function PlatformTabs({ t, lang }: { t: Copy; lang: string }) {
  const [tab, setTab] = useState(0);
  const [mod, setMod] = useState(0);
  const art = useRef<HTMLDivElement>(null);
  const inView = useInView(art);
  const reduce = usePrefersReducedMotion();
  const scale = useFitScale(art, 684);
  const cur = t.tabs[tab];
  const m = cur.modules[mod];
  const rows = m.features.length;
  const outAt = 4 + rows + 2;

  const times = useMemo(() => {
    const at = [150, 650, 1050, 1450];
    for (let k = 0; k < rows; k++) at.push(1850 + k * 520);
    const last = at[at.length - 1];
    at.push(last + 700, last + 3400);
    return at;
  }, [rows]);
  const nMods = cur.modules.length;
  const next = useCallback(() => setMod((x) => (x + 1) % nMods), [nMods]);
  const s = useTimeline(times, times[times.length - 1] + 700, inView, reduce, 4 + rows + 1, `${tab}-${mod}`, next);
  const pick = (ti: number, mi = 0) => {
    setTab(ti);
    setMod(mi);
  };
  const on = (a: number) => (s >= a && s < outAt ? " on" : "");

  return (
    <div className="nv-plat" style={{ "--accent": ACCENT[tab] } as CSSProperties}>
      <h2 className="nv-statement" data-nv-rv="" dir="auto">
        {t.title}
      </h2>
      <div className="nv-frame nv-tabs" role="tablist" data-nv-rv="">
        {t.tabs.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`nv-tab-${x.id}`}
            aria-selected={i === tab}
            aria-controls="nv-plat-panel"
            className={`nv-tab${i === tab ? " is-on" : ""}`}
            style={{ "--c": ACCENT[i] } as CSSProperties}
            onClick={() => pick(i)}
          >
            <span className="nv-tab-in">
              <span className="nv-tab-ic">
                <Icon name={TAB_ICONS[i]} size={22} />
              </span>
              <span dir="auto">{x.name}</span>
              <Icon name="chev" size={18} className="nv-tab-chev" />
            </span>
          </button>
        ))}
      </div>
      <div className="nv-frame nv-panel" id="nv-plat-panel" role="tabpanel" aria-labelledby={`nv-tab-${cur.id}`} data-nv-rv="">
        <div className="nv-panel-copy" key={cur.id}>
          <p className="nv-eyebrow nv-fx" style={{ "--d": "0s" } as CSSProperties}>
            <button type="button" aria-label={uiLabels(lang).prev} onClick={() => pick((tab + t.tabs.length - 1) % t.tabs.length)}>
              ‹
            </button>
            <span dir="auto">{cur.eyebrow}</span>
            <button type="button" aria-label={uiLabels(lang).next} onClick={() => pick((tab + 1) % t.tabs.length)}>
              ›
            </button>
          </p>
          <h3 className="nv-h3 nv-fx" style={{ "--d": ".05s" } as CSSProperties} dir="auto">
            {cur.title}
          </h3>
          <p className="nv-body nv-fx" style={{ "--d": ".1s" } as CSSProperties} dir="auto">
            {cur.body}
          </p>
          <a className="nv-more nv-fx" style={{ "--d": ".15s" } as CSSProperties} href={`/${lang}/demo`}>
            <span>{cur.link}</span>
            <i>
              <Icon name="chev" size={14} />
            </i>
          </a>
          <ul className="nv-mlist">
            {cur.modules.map((x, i) => (
              <li key={x.name} className="nv-fx-l" style={{ "--d": `${0.1 + i * 0.06}s` } as CSSProperties}>
                <button type="button" className={i === mod ? "is-on" : ""} onClick={() => pick(tab, i)} aria-pressed={i === mod}>
                  <span className="nv-mlist-ic">
                    <Icon name={MOD_ICONS[cur.id]?.[i] ?? "doc"} size={20} />
                  </span>
                  <span dir="auto">{x.name}</span>
                  <Icon name="chev" size={16} className="nv-mlist-chev" />
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="nv-panel-art" ref={art}>
          <svg className="nv-stairs" viewBox="0 0 684 597" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
            <path d="M548 0h136v136zM548 136h136v136zM548 272h136v136zM548 408h136v136zM630 544h54v53z" />
          </svg>
          <div className="nv-win-stage" style={{ transform: `scale(${scale})` }} aria-hidden="true">
            <div className={`nv-win-scroll${s >= 5 + rows && s < outAt ? " up" : ""}`}>
              <div className={`nv-win-bar${s >= 1 && s < outAt ? " on" : ""}${s >= 2 ? " top" : ""}`}>
                <span className="nv-win-brand">
                  <NovaMark size={22} /> NOVA
                </span>
                <span className="nv-win-tabs">
                  {TAB_ICONS.map((ic, i) => (
                    <i key={ic} className={i === tab ? "is-on" : ""}>
                      <Icon name={ic} size={16} />
                    </i>
                  ))}
                </span>
              </div>
              <div className={`nv-win-card${on(3)}`}>
                <div className={`nv-win-title${on(4)}`}>
                  <span className="nv-win-ic">
                    <Icon name={MOD_ICONS[cur.id]?.[mod] ?? "doc"} size={18} />
                  </span>
                  {m.name}
                </div>
                <p className={`nv-win-sub${on(4)}`}>
                  <Icon name="arrow" size={12} /> {t.cardFeatures}
                </p>
                {m.features.map((f, i) => (
                  <code key={f} className={`nv-win-row${on(5 + i)}`}>
                    <span>{f}</span>
                  </code>
                ))}
              </div>
              <div className={`nv-win-wire${on(5 + rows)}`}>
                <i />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
