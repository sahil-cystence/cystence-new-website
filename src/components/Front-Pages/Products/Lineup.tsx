import type { CSSProperties } from "react";
import type { Dictionary } from "@/utils/getDictionary";
import { Glyph, Mark } from "../Finards-Lite/product/icons";
import Arrow from "./Arrow";

type L = Dictionary["productsPage"]["lineup"];
type Item = L["items"][number];
const d = (n: number) => ({ "--d": `${n * 0.08}s` }) as CSSProperties;

/* Small art per product, drawn in CSS/SVG (no images). */
function Art({ it }: { it: Item }) {
  if (it.kind === "finards")
    return (
      <div className="pp-ln-art pp-ln-fin" aria-hidden="true">
        <span className="pp-ln-fin-mark">
          <Mark size={40} color="currentColor" />
        </span>
        <span className="pp-ln-fin-ring" />
        <span className="pp-ln-fin-ring pp-ln-fin-ring2" />
      </div>
    );
  if (it.kind === "nova")
    return (
      <div className="pp-ln-art pp-ln-nova" aria-hidden="true">
        <span className="pp-ln-tile pp-ln-tile-on">
          <Glyph name="people" size={18} color="currentColor" />
          {it.hrm}
        </span>
        {["chart", "box", "card", "doc", "shield"].map((g, i) => (
          <span key={g} className="pp-ln-tile" style={d(i + 1)}>
            <Glyph name={g} size={18} color="currentColor" />
          </span>
        ))}
        <span className="pp-ln-nova-more">{it.more}</span>
      </div>
    );
  if (it.kind === "iot")
    return (
      <div className="pp-ln-art pp-ln-iot" aria-hidden="true">
        <svg className="pp-ln-lock" viewBox="0 0 64 72" width="64" height="72" fill="none">
          <path className="pp-ln-shackle" d="M18 32V22a14 14 0 0 1 28 0v10" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <rect x="8" y="30" width="48" height="38" rx="10" fill="currentColor" />
          <circle cx="32" cy="46" r="5" fill="var(--card)" />
          <rect x="30" y="48" width="4" height="10" rx="2" fill="var(--card)" />
        </svg>
        <span className="pp-ln-wave" />
        <span className="pp-ln-wave pp-ln-wave2" />
        <span className="pp-ln-wave pp-ln-wave3" />
        <span className="pp-ln-iot-tag">{it.lockLabel}</span>
      </div>
    );
  return (
    <div className="pp-ln-art pp-ln-hotel" aria-hidden="true">
      <svg viewBox="0 0 120 84" width="120" height="84" fill="none">
        <rect x="18" y="10" width="84" height="74" rx="6" fill="currentColor" opacity="0.12" />
        <rect x="18" y="10" width="84" height="74" rx="6" stroke="currentColor" strokeWidth="2" />
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <rect key={`${r}${c}`} className="pp-ln-win" x={28 + c * 18} y={20 + r * 16} width="10" height="9" rx="2" fill="currentColor" style={{ ["--w" as string]: `${(r * 4 + c) * 0.37}s` }} />
          )),
        )}
        <rect x="50" y="66" width="20" height="18" rx="3" fill="currentColor" />
      </svg>
    </div>
  );
}

/* "Our products": Finards Lite (live), Nova Enterprise, Cystence IoT and hotel management. */
export default function Lineup({ t, href }: { t: L; href: (h: string) => string }) {
  return (
    <section id="products" className="pp-sec pp-ln" aria-labelledby="pp-ln-title">
      <div className="pp-sechead" data-rv="">
        <p className="pp-eyebrow" dir="auto">
          {t.eyebrow}
        </p>
        <h2 id="pp-ln-title" className="pp-h2" dir="auto">
          <span>{t.title1}</span> <span className="pp-h2-mute">{t.title2}</span>
        </h2>
        <p className="pp-lead" dir="auto">
          {t.body}
        </p>
      </div>
      <ul className="pp-ln-grid">
        {t.items.map((it, i) => {
          const st = it.status as keyof L["status"];
          const inner = (
            <>
              <div className="pp-ln-top">
                <span className={`pp-ln-status pp-ln-status-${st}`}>
                  <i />
                  {t.status[st]}
                </span>
              </div>
              <Art it={it} />
              <h3 className="pp-ln-name" dir="auto">
                {it.name}
              </h3>
              <p className="pp-ln-tag" dir="auto">
                {it.tagline}
              </p>
              <p className="pp-ln-body" dir="auto">
                {it.body}
              </p>
              <ul className="pp-ln-chips">
                {it.chips.map((c) => (
                  <li key={c} dir="auto">
                    {c}
                  </li>
                ))}
              </ul>
              {it.cta ? (
                <span className="pp-card-more">
                  {it.cta}
                  <Arrow />
                </span>
              ) : null}
            </>
          );
          return (
            <li key={it.id} id={it.id} className={`pp-ln-card pp-ln-${it.kind}-card`} data-rv="" style={d(i)}>
              {it.href ? (
                <a className="pp-ln-in" href={href(it.href)}>
                  {inner}
                </a>
              ) : (
                <div className="pp-ln-in">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
