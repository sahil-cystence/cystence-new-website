import type { Dictionary } from "@/utils/getDictionary";
import CompanyReveal from "../Company/CompanyReveal";
import { Arrow, Shapes, d } from "../Company/parts";
import LegalToc from "./LegalToc";
import "../Company/company.css";
import "./legal.css";

type Props = { dict: Dictionary; lang: string; kind: "terms" | "privacy" | "cookies" };

/* Terms of service / Privacy statement / Cookie policy body: sticky table of contents beside numbered sections,
   then a questions card with links to the other legal pages. Section anchors come from `id`. */
export default function LegalDoc({ dict, lang, kind }: Props) {
  const c = dict.legalPages.common;
  const t = dict.legalPages[kind];
  const href = (h: string) => `/${lang}${h}`;
  // a page may carry its own "last updated" date; otherwise the shared one applies
  const updatedDate = "updatedDate" in t && t.updatedDate ? t.updatedDate : c.updatedDate;
  const related = [
    { key: "terms", label: c.terms, href: href("/legal/terms") },
    { key: "privacy", label: c.privacy, href: href("/legal/privacy") },
    { key: "cookies", label: c.cookies, href: href("/legal/cookies") },
    { key: "security", label: c.security, href: href("/security") },
    { key: "status", label: c.status, href: href("/status") },
  ].filter((r) => r.key !== kind);

  return (
    <div className="co co-body lg cy-keep">
      <CompanyReveal />

      <div className="lg-doc">
        <aside className="lg-side" data-rv="">
          <span className="co-status lg-updated">
            <i />
            {c.updated}: {updatedDate}
          </span>
          <LegalToc label={c.onThisPage} items={t.sections.map((s) => ({ id: s.id, title: s.title }))} />
        </aside>

        <article className="lg-article">
          {t.sections.map((s, i) => (
            <section key={s.id} id={s.id} className="lg-sec" aria-labelledby={`${s.id}-title`} data-rv="">
              <h2 id={`${s.id}-title`} className="lg-h2" dir="auto">
                <span className="lg-num">{String(i + 1).padStart(2, "0")}</span>
                <span>{s.title}</span>
              </h2>
              {s.body.map((p) => (
                <p key={p} className="lg-p" dir="auto">
                  {p}
                </p>
              ))}
              {"list" in s && s.list ? (
                <ul className="lg-list">
                  {s.list.map((li) => (
                    <li key={li} dir="auto">
                      {li}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </article>
      </div>

      <section className="co-sec lg-ask" data-rv="" style={d(0)}>
        <div className="lg-ask-copy">
          <Shapes />
          <h2 className="co-h2 co-h2-sm" dir="auto">
            {c.questions.title}
          </h2>
          <p className="co-lead" dir="auto">
            {c.questions.body}
          </p>
          <a className="co-btn co-btn-dark" href={href("/contact")}>
            {c.questions.cta}
            <Arrow />
          </a>
        </div>
        <nav className="lg-ask-links" aria-label={c.related}>
          <p className="lg-toc-cap" dir="auto">
            {c.related}
          </p>
          {related.map((r) => (
            <a key={r.key} className="lg-ask-link" href={r.href}>
              <span dir="auto">{r.label}</span>
              <Arrow />
            </a>
          ))}
        </nav>
      </section>
    </div>
  );
}
