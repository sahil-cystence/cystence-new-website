import type { CSSProperties } from "react";
import type { Dictionary } from "@/utils/getDictionary";
import HeroFlow from "./HeroFlow";
import Icon, { type IconName } from "./Icons";
import Mosaic from "./Mosaic";
import "./enterprise.css";

const STRIP_ICONS: IconName[] = ["ledger", "receipt", "pie", "cart", "box", "coins", "shelf", "gear", "badge", "wrench", "route", "people"];

/* Split hero in a bordered frame: copy left, looping storyboard right, brand tiles on the seam,
   module strip underneath whose slots crossfade between two module names. */
export default function EnterpriseHero({ dict, lang }: { dict: Dictionary; lang: string }) {
  const t = dict.enterprisePage.hero;
  const half = Math.ceil(t.strip.length / 2);
  return (
    <header className="nv nv-hero-sec cy-keep">
      <div className="nv-frame nv-hero">
        <div className="nv-hero-copy">
          <p className="nv-pill nv-in" style={{ "--d": "0s" } as CSSProperties}>
            <b>{t.badge}</b>
            <span dir="auto">{t.badgeText}</span>
          </p>
          <h1 className="nv-h1 nv-in" style={{ "--d": ".08s" } as CSSProperties} dir="auto">
            {t.title}
          </h1>
          <p className="nv-hero-sub nv-in" style={{ "--d": ".16s" } as CSSProperties} dir="auto">
            {t.sub}
          </p>
          <ul className="nv-hero-points nv-in" style={{ "--d": ".2s" } as CSSProperties}>
            {t.points.map((p) => (
              <li key={p} dir="auto">{p}</li>
            ))}
          </ul>
          <div className="nv-btns nv-in" style={{ "--d": ".24s" } as CSSProperties}>
            <a className="nv-btn nv-btn-dark" href={`/${lang}/demo`}>
              {t.primary}
            </a>
            <a className="nv-btn" href={`/${lang}/products`}>
              {t.secondary}
            </a>
          </div>
          <Mosaic
            className="nv-hero-tiles"
            cells={[
              ["hex", 2, 0],
              ["chev", 0, 1],
              ["dia", 1, 1],
              ["arch", 2, 1],
            ]}
          />
        </div>
        <div className="nv-hero-art">
          {/* same stair shades as the platform panel, on orange */}
          <svg className="nv-stairs" viewBox="0 0 620 651" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
            <path d="M484 0h136v136zM484 136h136v136zM484 272h136v136zM484 408h136v136zM566 544h54v54z" />
          </svg>
          <HeroFlow t={t.flow} />
        </div>
      </div>
      <div className="nv-frame nv-strip">
        {Array.from({ length: half }, (_, i) => (
          <div key={i} className="nv-strip-slot" style={{ "--i": i } as CSSProperties}>
            {[i, i + half].map((k) =>
              t.strip[k] ? (
                <span key={k} className="nv-strip-item" dir="auto">
                  <Icon name={STRIP_ICONS[k % STRIP_ICONS.length]} size={22} />
                  {t.strip[k]}
                </span>
              ) : null,
            )}
          </div>
        ))}
      </div>
    </header>
  );
}
