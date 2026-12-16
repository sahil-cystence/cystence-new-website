import type { Dictionary } from "@/utils/getDictionary";
import CompanyReveal from "./CompanyReveal";
import ProductArt from "./ProductArt";
import { Arrow, Closing, OfficeBlock, Status, d } from "./parts";
import "./company.css";

type Props = { dict: Dictionary; lang: string };

/* About page body: what we build (four products with status), how we work, office, closing CTA.
   Anchors: #build, #values, #office. */
export default function AboutSections({ dict, lang }: Props) {
  const c = dict.companyPages;
  const t = c.about;
  const href = (h: string) => `/${lang}${h}`;
  const status = c.common.status;

  return (
    <div className="co co-body cy-keep">
      <CompanyReveal />

      <section id="build" className="co-sec" aria-labelledby="co-build-title">
        <div className="co-sechead" data-rv="">
          <p className="co-eyebrow" dir="auto">
            {t.build.eyebrow}
          </p>
          <h2 id="co-build-title" className="co-h2" dir="auto">
            <span>{t.build.title1}</span> <span className="co-h2-mute">{t.build.title2}</span>
          </h2>
          <p className="co-lead" dir="auto">
            {t.build.body}
          </p>
        </div>
        <ul className="co-prod-grid">
          {t.build.items.map((it, i) => {
            const inner = (
              <>
                <div className="co-prod-top">
                  <Status kind={it.status}>{status[it.status as keyof typeof status]}</Status>
                </div>
                <ProductArt kind={it.kind} />
                <h3 className="co-prod-name" dir="auto">
                  {it.name}
                </h3>
                <p className="co-prod-body" dir="auto">
                  {it.body}
                </p>
                {it.cta ? (
                  <span className="co-more">
                    {it.cta}
                    <Arrow />
                  </span>
                ) : null}
              </>
            );
            return (
              <li key={it.id} className={`co-prod co-prod-${it.kind}`} data-rv="" style={d(i)}>
                {it.href ? (
                  <a className="co-prod-in" href={href(it.href)}>
                    {inner}
                  </a>
                ) : (
                  <div className="co-prod-in">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section id="values" className="co-sec co-values" aria-labelledby="co-values-title">
        <div className="co-values-head" data-rv="">
          <p className="co-eyebrow" dir="auto">
            {t.values.eyebrow}
          </p>
          <h2 id="co-values-title" className="co-h2" dir="auto">
            <span>{t.values.title1}</span> <span className="co-h2-mute">{t.values.title2}</span>
          </h2>
        </div>
        <ol className="co-values-list">
          {t.values.items.map((v, i) => (
            <li key={v.title} className="co-value" data-rv="" style={d(i)}>
              <span className="co-value-num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="co-value-title" dir="auto">
                {v.title}
              </h3>
              <p className="co-value-body" dir="auto">
                {v.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <OfficeBlock t={c.common.office} />

      <Closing
        title={t.closing.title}
        body={t.closing.body}
        primary={{ label: t.closing.primary, href: href("/demo") }}
        secondary={{ label: t.closing.secondary, href: href("/free-trial") }}
      />
    </div>
  );
}
