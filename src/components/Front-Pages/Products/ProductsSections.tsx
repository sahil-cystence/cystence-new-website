import type { CSSProperties } from "react";
import type { Dictionary } from "@/utils/getDictionary";
import { Glyph, Mark } from "../Finards-Lite/product/icons";
import FlagshipMock from "./FlagshipMock";
import ModuleViz from "./ModuleViz";
import ProductsReveal from "./ProductsReveal";
import Shapes from "./Shapes";
import Arrow from "./Arrow";
import Lineup from "./Lineup";
import "./products.css";

type Props = { dict: Dictionary; lang: string };
const d = (n: number) => ({ "--d": `${n * 0.08}s` }) as CSSProperties;

/* Products page body: product lineup, Finards Lite flagship card, module groups, integrations band and closing CTA. */
export default function ProductsSections({ dict, lang }: Props) {
  const t = dict.productsPage;
  const f = t.flagship;
  const m = t.modules;
  const n = t.integrations;
  const c = t.closing;
  const href = (h: string) => `/${lang}${h}`;

  return (
    <div className="pp pp-body cy-keep">
      <Lineup t={t.lineup} href={href} />

      {/* Flagship */}
      <section id="finards-lite" className="pp-sec pp-flag" data-rv="">
        <div className="pp-flag-copy">
          <span className="pp-badge" dir="auto">
            <Mark size={14} color="currentColor" />
            {f.badge}
          </span>
          <h2 className="pp-flag-name" dir="auto">
            {f.name}
          </h2>
          <p className="pp-flag-tag" dir="auto">
            {f.tagline}
          </p>
          <p className="pp-flag-body" dir="auto">
            {f.body}
          </p>
          <ul className="pp-flag-points">
            {f.points.map(([h, b]) => (
              <li key={h}>
                <b dir="auto">{h}</b>
                <span dir="auto">{b}</span>
              </li>
            ))}
          </ul>
          <div className="pp-ctas pp-ctas-start">
            <a className="pp-btn pp-btn-dark" href={href("/finards-lite")}>
              {f.primary}
              <Arrow />
            </a>
            <a className="pp-btn pp-btn-light" href={href("/free-trial")}>
              {f.secondary}
            </a>
          </div>
          <p className="pp-flag-trial" dir="auto">
            {f.trial}
          </p>
        </div>
        <div className="pp-flag-art">
          <FlagshipMock m={f.mock} />
        </div>
      </section>

      {/* Modules */}
      <section className="pp-sec pp-mods" aria-labelledby="pp-mods-title">
        <div className="pp-sechead" data-rv="">
          <p className="pp-eyebrow" dir="auto">
            {m.eyebrow}
          </p>
          <h2 id="pp-mods-title" className="pp-h2" dir="auto">
            <span>{m.title1}</span> <span className="pp-h2-mute">{m.title2}</span>
          </h2>
          <p className="pp-lead" dir="auto">
            {m.body}
          </p>
        </div>

        {t.groups.map((g, gi) => (
          <div key={g.id} id={g.id} className="pp-group">
            <div className="pp-group-head" data-rv="">
              <span className="pp-group-num">{String(gi + 1).padStart(2, "0")}</span>
              <h3 className="pp-group-name" dir="auto">
                {g.name}
              </h3>
              <p className="pp-group-blurb" dir="auto">
                {g.blurb}
              </p>
            </div>
            <ul className="pp-grid">
              {g.items.map((it, i) => {
                const inner = (
                  <>
                    <div className="pp-card-top">
                      <span className="pp-ic">
                        <Glyph name={it.icon} size={22} color="currentColor" />
                      </span>
                      {it.tag ? <span className="pp-soon">{m.soon}</span> : null}
                    </div>
                    <h4 className="pp-card-name" dir="auto">
                      {it.name}
                    </h4>
                    <p className="pp-card-line" dir="auto">
                      {it.line}
                    </p>
                    <p className="pp-card-body" dir="auto">
                      {it.body}
                    </p>
                    {it.size === "wide" ? <ModuleViz id={it.id} v={t.viz} /> : null}
                    {it.href ? (
                      <span className="pp-card-more">
                        {m.more}
                        <Arrow />
                      </span>
                    ) : null}
                  </>
                );
                return (
                  <li key={it.id} className={`pp-card${it.size === "wide" ? " pp-card-wide" : ""}${it.tag ? " pp-card-soon" : ""}`} data-rv="" style={d(i)}>
                    {it.href ? (
                      <a className="pp-card-in" href={href(it.href)}>
                        {inner}
                      </a>
                    ) : (
                      <div className="pp-card-in">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>

      {/* Integrations & API */}
      <section id="integrations" className="pp-sec pp-int" data-rv="">
        <div className="pp-int-copy">
          <p className="pp-eyebrow pp-eyebrow-inv" dir="auto">
            {n.eyebrow}
          </p>
          <h2 className="pp-h2 pp-h2-inv" dir="auto">
            <span>{n.title1}</span> <span className="pp-h2-mute">{n.title2}</span>
          </h2>
          <p className="pp-int-body" dir="auto">
            {n.body}
          </p>
          <a className="pp-btn pp-btn-yellow" href={href("/finards-lite#integrations")}>
            {n.cta}
            <Arrow />
          </a>
        </div>
        <div className="pp-hub" aria-hidden="true">
          <svg className="pp-hub-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
            {HUB.map(([x, y]) => (
              <line key={`${x}-${y}`} x1="50" y1="50" x2={x} y2={y} vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          <span className="pp-hub-core">
            <Mark size={34} color="#002233" />
            <b>{n.hub}</b>
          </span>
          {n.nodes.map((label, i) => (
            <span key={label} className="pp-hub-node" style={{ left: `${HUB[i][0]}%`, top: `${HUB[i][1]}%`, ...d(i) }}>
              <Glyph name={HUB_ICONS[i]} size={16} color="currentColor" />
              {label}
            </span>
          ))}
        </div>
        <div className="pp-marquee" aria-hidden="true">
          {[0, 1].map((row) => (
            <div key={row} className={`pp-marquee-row${row ? " rev" : ""}`}>
              {[0, 1].map((copy) => (
                <span key={copy} className="pp-marquee-set">
                  {(row ? [...n.tiles].reverse() : n.tiles).map((tile) => (
                    <span key={tile} className="pp-tile">
                      {tile}
                    </span>
                  ))}
                </span>
              ))}
            </div>
          ))}
        </div>
        <p className="pp-sr">{n.tiles.join(", ")}</p>
      </section>

      {/* Closing CTA */}
      <section className="pp-sec pp-close" data-rv="">
        <Shapes className="pp-close-shapes" />
        <p className="pp-eyebrow" dir="auto">
          {c.eyebrow}
        </p>
        <h2 className="pp-close-title" dir="auto">
          {c.title}
        </h2>
        <p className="pp-lead" dir="auto">
          {c.body}
        </p>
        <div className="pp-ctas">
          <a className="pp-btn pp-btn-dark" href={href("/free-trial")}>
            {c.primary}
            <Arrow />
          </a>
          <a className="pp-btn pp-btn-light" href={href("/demo")}>
            {c.secondary}
          </a>
        </div>
      </section>

      <ProductsReveal />
    </div>
  );
}

/* Hub node positions (% of the hub box) and their glyphs, in the order of integrations.nodes. */
const HUB: [number, number][] = [
  [22, 14],
  [78, 14],
  [12, 50],
  [88, 50],
  [22, 86],
  [78, 86],
];
const HUB_ICONS = ["bank", "receipt", "printer", "sheet", "chat", "code"];
