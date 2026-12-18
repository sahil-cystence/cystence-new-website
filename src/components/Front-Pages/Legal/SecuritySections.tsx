import type { Dictionary } from "@/utils/getDictionary";
import { Glyph } from "../Finards-Lite/product/icons";
import CompanyReveal from "../Company/CompanyReveal";
import { Arrow, Closing, d } from "../Company/parts";
import "../Company/company.css";
import "./legal.css";

type Props = { dict: Dictionary; lang: string };

/* Security and compliance body: protection pillars (#protect), tax compliance band (#compliance),
   the customer's part, responsible disclosure (#report), closing CTA. */
export default function SecuritySections({ dict, lang }: Props) {
  const t = dict.legalPages.security;
  const href = (h: string) => `/${lang}${h}`;

  return (
    <div className="co co-body lg cy-keep">
      <CompanyReveal />

      <section id="protect" className="co-sec" aria-labelledby="sc-protect-title">
        <div className="co-sechead" data-rv="">
          <p className="co-eyebrow" dir="auto">
            {t.pillars.eyebrow}
          </p>
          <h2 id="sc-protect-title" className="co-h2" dir="auto">
            <span>{t.pillars.title1}</span> <span className="co-h2-mute">{t.pillars.title2}</span>
          </h2>
        </div>
        <ul className="co-area-grid sc-grid">
          {t.pillars.items.map((p, i) => (
            <li key={p.title} className="co-area sc-pillar" data-rv="" style={d(i % 2)}>
              <span className="co-ic">
                <Glyph name={p.icon} size={22} color="currentColor" />
              </span>
              <h3 className="co-area-title" dir="auto">
                {p.title}
              </h3>
              <p className="co-area-body" dir="auto">
                {p.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="compliance" className="co-sec co-office sc-band" aria-labelledby="sc-comp-title" data-rv="">
        <div className="co-office-copy">
          <p className="co-eyebrow co-eyebrow-inv" dir="auto">
            {t.compliance.eyebrow}
          </p>
          <h2 id="sc-comp-title" className="co-h2 co-h2-inv" dir="auto">
            <span>{t.compliance.title1}</span> <span className="co-h2-mute">{t.compliance.title2}</span>
          </h2>
          <p className="sc-band-body" dir="auto">
            {t.compliance.body}
          </p>
        </div>
        <ul className="sc-auth">
          {t.compliance.items.map((a, i) => (
            <li key={a.title} className="sc-auth-item" style={d(i)}>
              <span className="sc-auth-code">{a.title}</span>
              <span className="sc-auth-body" dir="auto">
                {a.body}
              </span>
              <span className="sc-auth-tick" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 7.5l2.5 2.5L11 4.5" />
                </svg>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="co-sec co-why" aria-labelledby="sc-part-title">
        <div className="co-why-copy" data-rv="">
          <p className="co-eyebrow" dir="auto">
            {t.yourPart.eyebrow}
          </p>
          <h2 id="sc-part-title" className="co-h2" dir="auto">
            <span>{t.yourPart.title1}</span> <span className="co-h2-mute">{t.yourPart.title2}</span>
          </h2>
          <p className="co-lead" dir="auto">
            {t.yourPart.body}
          </p>
        </div>
        <ul className="co-why-points">
          {t.yourPart.points.map((p, i) => (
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

      <section id="report" className="co-sec co-roles" aria-labelledby="sc-report-title" data-rv="">
        <div className="co-roles-copy">
          <p className="co-eyebrow" dir="auto">
            {t.report.eyebrow}
          </p>
          <h2 id="sc-report-title" className="co-h2 co-h2-sm" dir="auto">
            {t.report.title}
          </h2>
          <p className="co-lead" dir="auto">
            {t.report.body}
          </p>
          <div className="co-ctas co-ctas-start">
            <a className="co-btn co-btn-dark" href={href("/contact")}>
              {t.report.cta}
              <Arrow />
            </a>
          </div>
        </div>
        <div className="co-roles-board">
          <span className="co-roles-cap" dir="auto">
            {t.report.board}
          </span>
          {t.report.items.map((it, i) => (
            <span key={it} className="sc-check" style={d(i)}>
              <span className="sc-check-num">{i + 1}</span>
              <span dir="auto">{it}</span>
            </span>
          ))}
        </div>
      </section>

      <Closing
        title={t.closing.title}
        body={t.closing.body}
        primary={{ label: t.closing.primary, href: href("/contact") }}
        secondary={{ label: t.closing.secondary, href: href("/legal/privacy") }}
      />
    </div>
  );
}
