import type { CSSProperties } from "react";
import type { Dictionary } from "@/utils/getDictionary";
import Shapes from "./Shapes";
import Arrow from "./Arrow";
import "./products.css";

const d = (n: number) => ({ "--d": `${n * 0.08}s` }) as CSSProperties;

/* Centred page hero: brand mosaic, eyebrow, headline, sub, CTAs and group jump links. */
export default function ProductsHero({ dict, lang }: { dict: Dictionary; lang: string }) {
  const t = dict.productsPage.hero;
  const lineup = dict.productsPage.lineup.items;
  return (
    <header className="pp pp-hero cy-keep">
      <div className="pp-hero-in">
        <div data-rv="" style={d(0)}>
          <Shapes className="pp-hero-shapes" />
        </div>
        <p className="pp-eyebrow" data-rv="" style={d(1)} dir="auto">
          {t.eyebrow}
        </p>
        <h1 className="pp-hero-title" dir="auto">
          <span className="pp-line" data-rv="" style={d(2)}>
            <span>{t.title1}</span>
          </span>
          <span className="pp-line" data-rv="" style={d(3)}>
            <span>{t.title2}</span>
          </span>
        </h1>
        <p className="pp-hero-sub" data-rv="" style={d(4)} dir="auto">
          {t.sub}
        </p>
        <div className="pp-ctas" data-rv="" style={d(5)}>
          <a className="pp-btn pp-btn-dark" href="#products">
            {t.primary}
            <Arrow />
          </a>
          <a className="pp-btn pp-btn-light" href={`/${lang}/demo`}>
            {t.secondary}
          </a>
        </div>
        <nav className="pp-jump" aria-label={t.jump} data-rv="" style={d(6)}>
          {lineup.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="pp-jump-link">
              {g.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
