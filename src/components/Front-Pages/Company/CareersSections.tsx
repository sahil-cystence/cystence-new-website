import type { Dictionary } from "@/utils/getDictionary";
import { Glyph } from "../Finards-Lite/product/icons";
import CompanyReveal from "./CompanyReveal";
import { Arrow, Closing, SOCIAL, d } from "./parts";
import "./company.css";

type Props = { dict: Dictionary; lang: string };

const LINKEDIN = SOCIAL[0].href;

/* Careers page body: why work here (what we work on), areas we build in, open roles (honest empty
   state, no listings), closing CTA. Anchors: #why, #areas, #roles. */
export default function CareersSections({ dict, lang }: Props) {
  const t = dict.companyPages.careers;
  const href = (h: string) => `/${lang}${h}`;

  return (
    <div className="co co-body cy-keep">
      <CompanyReveal />

      <section id="why" className="co-sec co-why" aria-labelledby="co-why-title">
        <div className="co-why-copy" data-rv="">
          <p className="co-eyebrow" dir="auto">
            {t.why.eyebrow}
          </p>
          <h2 id="co-why-title" className="co-h2" dir="auto">
            <span>{t.why.title1}</span> <span className="co-h2-mute">{t.why.title2}</span>
          </h2>
          <p className="co-lead" dir="auto">
            {t.why.body}
          </p>
        </div>
        <ul className="co-why-points">
          {t.why.points.map((p, i) => (
            <li key={p.title} className="co-why-point" data-rv="" style={d(i + 1)}>
              <span className={`co-why-mark co-why-mark-${i}`} aria-hidden="true" />
              <div>
                <h3 dir="auto">{p.title}</h3>
                <p dir="auto">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="areas" className="co-sec" aria-labelledby="co-areas-title">
        <div className="co-sechead" data-rv="">
          <p className="co-eyebrow" dir="auto">
            {t.areas.eyebrow}
          </p>
          <h2 id="co-areas-title" className="co-h2" dir="auto">
            <span>{t.areas.title1}</span> <span className="co-h2-mute">{t.areas.title2}</span>
          </h2>
        </div>
        <ul className="co-area-grid">
          {t.areas.items.map((a, i) => (
            <li key={a.title} className="co-area" data-rv="" style={d(i % 3)}>
              <span className="co-ic">
                <Glyph name={a.icon} size={22} color="currentColor" />
              </span>
              <h3 className="co-area-title" dir="auto">
                {a.title}
              </h3>
              <p className="co-area-body" dir="auto">
                {a.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="roles" className="co-sec co-roles" aria-labelledby="co-roles-title" data-rv="">
        <div className="co-roles-copy">
          <p className="co-eyebrow" dir="auto">
            {t.roles.eyebrow}
          </p>
          <h2 id="co-roles-title" className="co-h2 co-h2-sm" dir="auto">
            {t.roles.title}
          </h2>
          <p className="co-lead" dir="auto">
            {t.roles.body}
          </p>
          <div className="co-ctas co-ctas-start">
            <a className="co-btn co-btn-dark" href={href("/contact")}>
              {t.roles.contact}
              <Arrow />
            </a>
            <a className="co-btn co-btn-light" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              {t.roles.linkedin}
            </a>
          </div>
        </div>
        {/* Placeholder rows only: real openings would replace this list when roles are posted. */}
        <div className="co-roles-board" aria-hidden="true">
          <span className="co-roles-cap">{t.roles.placeholder}</span>
          {[0, 1, 2].map((i) => (
            <span key={i} className="co-roles-row" style={d(i)}>
              <i className="co-roles-dot" />
              <i className="co-roles-bar" />
              <i className="co-roles-bar co-roles-bar-s" />
            </span>
          ))}
        </div>
      </section>

      <Closing
        title={t.closing.title}
        body={t.closing.body}
        primary={{ label: t.closing.primary, href: href("/products") }}
        secondary={{ label: t.closing.secondary, href: href("/blog") }}
      />
    </div>
  );
}
