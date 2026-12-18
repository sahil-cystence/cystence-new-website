import type { Dictionary } from "@/utils/getDictionary";
import { INCIDENTS, SERVICE_STATUS, type ServiceState } from "@/data/status";
import CompanyReveal from "../Company/CompanyReveal";
import { Arrow, d } from "../Company/parts";
import "../Company/company.css";
import "./legal.css";

type Props = { dict: Dictionary; lang: string };

/* worst state wins for the banner */
const RANK: ServiceState[] = ["operational", "maintenance", "degraded", "outage"];

/* Status body: overall banner, one row per service, incident history and a help card.
   States come from src/data/status.ts. */
export default function StatusSections({ dict, lang }: Props) {
  const t = dict.legalPages.status;
  const rows = t.components.items.map((c) => ({ ...c, state: SERVICE_STATUS[c.key] ?? "operational" }));
  const overall = rows.reduce<ServiceState>((w, r) => (RANK.indexOf(r.state) > RANK.indexOf(w) ? r.state : w), "operational");

  return (
    <div className="co co-body lg cy-keep">
      <CompanyReveal />

      <section className="co-sec" aria-labelledby="st-title">
        <div className={`st-banner st-${overall}`} data-rv="">
          <span className="st-pulse" aria-hidden="true" />
          <p className="st-banner-text" dir="auto">
            {t.overall[overall]}
          </p>
          <span className="st-banner-date">{dict.legalPages.common.updatedDate}</span>
        </div>

        <div className="st-head" data-rv="" style={d(1)}>
          <p className="co-eyebrow" dir="auto">
            {t.components.eyebrow}
          </p>
          <h2 id="st-title" className="co-h2 co-h2-sm" dir="auto">
            {t.components.title}
          </h2>
        </div>
        <ul className="st-list" data-rv="" style={d(2)}>
          {rows.map((r) => (
            <li key={r.key} className="st-row">
              <div>
                <h3 className="st-name" dir="auto">
                  {r.name}
                </h3>
                <p className="st-desc" dir="auto">
                  {r.body}
                </p>
              </div>
              <span className={`st-pill st-${r.state}`}>
                <i />
                {t.states[r.state]}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="co-sec st-incidents" aria-labelledby="st-inc-title">
        <div className="st-head" data-rv="">
          <p className="co-eyebrow" dir="auto">
            {t.incidents.eyebrow}
          </p>
          <h2 id="st-inc-title" className="co-h2 co-h2-sm" dir="auto">
            {t.incidents.title}
          </h2>
        </div>
        {INCIDENTS.length ? (
          <ol className="st-inc-list" data-rv="">
            {INCIDENTS.map((inc) => (
              <li key={inc.date + inc.title} className="st-inc">
                <span className={`st-pill st-${inc.state}`}>
                  <i />
                  {t.states[inc.state]}
                </span>
                <h3 className="st-name">{inc.title}</h3>
                <p className="st-desc">{inc.body}</p>
                <time className="st-inc-date">{inc.date}</time>
              </li>
            ))}
          </ol>
        ) : (
          <div className="st-empty" data-rv="">
            <span className="st-empty-ic" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <p dir="auto">{t.incidents.empty}</p>
          </div>
        )}
        <p className="st-note" data-rv="" dir="auto">
          {t.incidents.authority}
        </p>
      </section>

      <section className="co-sec co-close" data-rv="">
        <h2 className="co-close-title st-help-title" dir="auto">
          {t.help.title}
        </h2>
        <p className="co-lead" dir="auto">
          {t.help.body}
        </p>
        <div className="co-ctas">
          <a className="co-btn co-btn-dark" href={`/${lang}/contact`}>
            {t.help.cta}
            <Arrow />
          </a>
        </div>
      </section>
    </div>
  );
}
