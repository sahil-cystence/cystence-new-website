import type { CSSProperties } from "react";
import "./pageHero.css";

export type HeroLink = { label: string; href: string };
type Props = {
  eyebrow: string;
  title1: string;
  title2: string;
  sub: string;
  /** primary (dark) then secondary (light) button */
  ctas?: [HeroLink, HeroLink?];
  /** optional row of jump pills under the buttons (e.g. #anchors) */
  links?: HeroLink[];
  linksLabel?: string;
  /** drifting dot field + floating brand shapes behind the text */
  field?: boolean;
};

const d = (n: number) => ({ "--d": `${n * 0.08}s` }) as CSSProperties;
const Arrow = () => (
  <svg className="ph-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2.5 7h9M7.5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* Universal centred page hero (Products, About, Careers, Contact): brand mosaic, eyebrow,
   two-line headline, sub, up to two CTAs and optional jump links. Content comes from props. */
export default function PageHero({ eyebrow, title1, title2, sub, ctas, links, linksLabel, field = false }: Props) {
  const [primary, secondary] = ctas ?? [];
  return (
    <header className="ph cy-keep">
      {field ? (
        <div className="ph-field" aria-hidden="true">
          <i className="ph-float ph-float-1" />
          <i className="ph-float ph-float-2" />
          <i className="ph-float ph-float-3" />
          <i className="ph-float ph-float-4" />
        </div>
      ) : null}
      <div className="ph-in">
        <span className="ph-shapes" data-rv="" style={d(0)} aria-hidden="true">
          <i className="ph-sh-arch" />
          <i className="ph-sh-leaf" />
          <i className="ph-sh-sq" />
          <i className="ph-sh-dot" />
        </span>
        <p className="ph-eyebrow" data-rv="" style={d(1)} dir="auto">
          {eyebrow}
        </p>
        <h1 className="ph-title" dir="auto">
          <span className="ph-line" data-rv="" style={d(2)}>
            <span>{title1}</span>
          </span>
          <span className="ph-line" data-rv="" style={d(3)}>
            <span>{title2}</span>
          </span>
        </h1>
        <p className="ph-sub" data-rv="" style={d(4)} dir="auto">
          {sub}
        </p>
        {primary ? (
          <div className="ph-ctas" data-rv="" style={d(5)}>
            <a className="ph-btn ph-btn-dark" href={primary.href}>
              {primary.label}
              <Arrow />
            </a>
            {secondary ? (
              <a className="ph-btn ph-btn-light" href={secondary.href}>
                {secondary.label}
              </a>
            ) : null}
          </div>
        ) : null}
        {links?.length ? (
          <nav className="ph-jump" aria-label={linksLabel} data-rv="" style={d(6)}>
            {links.map((l) => (
              <a key={l.href} href={l.href} className="ph-jump-link">
                {l.label}
              </a>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  );
}
