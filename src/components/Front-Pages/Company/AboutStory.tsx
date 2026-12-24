import type { Dictionary } from "@/utils/getDictionary";
import AboutReveal from "./AboutReveal";
import "./about-story.css";

/* About page as a calm, centred letter: a two-tone mission heading, a note from the team in a
   narrow column, a card of our products, "how we work" beside two tilted paper cards, and six
   guiding principles. Blocks fade up as they enter. Wrapper carries `cy-keep`; html.cy-dark
   themes it. */

const STROKES = [
  "M758.8 367.8 A262 262 0 1 0 543.4 840.6",
  "M709.6 836.2 A262 262 0 0 0 867.7 675.3",
  "M505 470 L632 640 L632 908",
  "M632 640 L872 352",
];
const Mark = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="240 290 700 680" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="112" strokeLinecap="butt">
      {STROKES.map((d, i) => <path key={i} d={d} />)}
    </g>
  </svg>
);
const Arrow = () => (
  <svg className="ab-arrow" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function AboutStory({ dict, lang }: { dict: Dictionary; lang: string }) {
  const t = dict.companyPages.aboutStory;
  const products = dict.companyPages.about.build.items;
  const status = dict.companyPages.common.status;
  return (
    <div className="ab cy-keep">
      <AboutReveal />

      {/* mission */}
      <header className="ab-hero" data-rv>
        <p className="ab-hero-pre">{t.hero.pre}</p>
        <h1 className="ab-hero-title">{t.hero.title}</h1>
      </header>

      {/* a note from the team */}
      <section className="ab-letter" data-rv>
        <h2 className="ab-letter-title">{t.letter.title}</h2>
        {t.letter.paras.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
        <p className="ab-sign">
          {t.letter.sign}
          <br />
          <span>{t.letter.signSub}</span>
        </p>
      </section>

      {/* products */}
      <section className="ab-card" data-rv>
        <h2 className="ab-card-title">{t.products.title}</h2>
        <p className="ab-card-sub">{t.products.sub}</p>
        <ul className="ab-people">
          {products.map((p, i) => {
            const body = (
              <>
                <span className={`ab-avatar ab-avatar-${i}`}>
                  <Mark />
                </span>
                <span className="ab-person">
                  <strong>{p.name}</strong>
                  <span className="ab-role">{p.body}</span>
                  <span className="ab-place">
                    <i className={`ab-dot ab-dot-${p.status}`} aria-hidden="true" />
                    {status[p.status as keyof typeof status]}
                    {p.href ? <Arrow /> : null}
                  </span>
                </span>
              </>
            );
            return (
              <li key={p.id}>
                {p.href ? (
                  <a className="ab-person-row" href={`/${lang}${p.href}`}>{body}</a>
                ) : (
                  <div className="ab-person-row">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* how we work, beside two paper cards */}
      <section className="ab-story">
        <div className="ab-story-copy" data-rv>
          <h2 className="ab-letter-title">{t.how.title}</h2>
          {t.how.paras.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <div className="ab-papers" aria-hidden="true" data-rv>
          <div className="ab-paper ab-paper-invoice">
            <div className="ab-inv-head">
              <Mark className="ab-inv-mark" />
              <span>{t.how.note.invoice} #1042</span>
            </div>
            <span className="ab-inv-line" />
            <span className="ab-inv-line ab-inv-short" />
            <span className="ab-inv-line" />
            <div className="ab-inv-total">
              <span>{t.how.note.total}</span>
              <b dir="ltr">Rs 48,500</b>
            </div>
            <span className="ab-inv-ok">{t.how.note.synced}</span>
          </div>
          <div className="ab-paper ab-paper-note">
            <ol>
              {t.how.note.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* guiding principles */}
      <section className="ab-principles">
        <h2 className="ab-principles-title" data-rv>{t.principles.title}</h2>
        <ul className="ab-grid" data-rv>
          {t.principles.items.map((p, i) => (
            <li key={p.t} style={{ "--i": i } as React.CSSProperties}>
              <h3>{p.t}</h3>
              <p>{p.b}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
