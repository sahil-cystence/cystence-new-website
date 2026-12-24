import type { CSSProperties } from "react";
import type { Dictionary } from "@/utils/getDictionary";
import AboutReveal from "./AboutReveal";
import ProductArt from "./ProductArt";
import "./company.css";
import "./about-story.css";

/* About page, in the homepage's language: General Sans display type, mono labels, navy + yellow,
   dotted lines. It answers, in order: what Cystence is building (centred statement hero over a
   "connected system" diagram: four products wired into one AI core and on to FBR / PRA / SRB),
   what Cystence is (a letter to business owners), who we are (split intro + facts row), what we
   do (product bento), our mission and vision (navy band, words light up on scroll), how we are
   changing business tech (a four-era bar that fills on scroll + four dot-matrix pillars) and a
   closing line. The shared CTA and footer follow (FramerShell). Wrapper carries `cy-keep`;
   html.cy-dark themes it. */

const STROKES = [
  "M758.8 367.8 A262 262 0 1 0 543.4 840.6",
  "M709.6 836.2 A262 262 0 0 0 867.7 675.3",
  "M505 470 L632 640 L632 908",
  "M632 640 L872 352",
];
/* the system diagram, in a 1200 x 460 box: product nodes, wires into the core, wires down to tax */
const NODES = [
  { x: 170, y: 110 },
  { x: 170, y: 330 },
  { x: 1030, y: 110 },
  { x: 1030, y: 330 },
];
const WIRES = [
  "M292 110 C420 110 420 175 510 182",
  "M292 330 C420 330 420 225 510 218",
  "M908 110 C780 110 780 175 690 182",
  "M908 330 C780 330 780 225 690 218",
];
const TAX_X = [480, 600, 720];
const TAX_WIRES = ["M590 292 C590 345 480 345 480 398", "M600 292 L600 398", "M610 292 C610 345 720 345 720 398"];
/* 5 x 5 dot-matrix icons for the four pillars (1 = lit) */
const DOTS = [
  "0010001110111110111000100",
  "0000000001000101010001000",
  "1101111011001001101111011",
  "0000001110010100111000000",
];
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

const Arrow = () => (
  <svg className="ab-arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Mark = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="240 290 700 680" aria-hidden="true">
    <g className="ab-mark-track">{STROKES.map((d) => <path key={d} d={d} />)}</g>
    <g className="ab-mark-flow">{STROKES.map((d, i) => <path key={d} d={d} style={{ "--i": i } as CSSProperties} />)}</g>
  </svg>
);
const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function AboutStory({ dict, lang }: { dict: Dictionary; lang: string }) {
  const t = dict.companyPages.aboutStory;
  const products = dict.companyPages.about.build.items;
  const status = dict.companyPages.common.status;
  const words = t.mission.text.split(" ");
  const taxChips = ["FBR", "PRA", "SRB"];
  return (
    <div className="ab cy-keep">
      <AboutReveal />

      {/* hero: centred statement */}
      <header className="ab-hero">
        <p className="ab-label" data-rv>{t.hero.eyebrow}</p>
        <h1 className="ab-hero-title" data-rv>
          <span>{t.hero.title1}</span> <span className="ab-dim">{t.hero.title2}</span>
        </h1>
        <p className="ab-hero-sub" data-rv>{t.hero.sub}</p>
        <div className="ab-ctas" data-rv>
          <a className="ab-btn ab-btn-dark" href={`/${lang}/demo`}>{t.hero.primary}<Arrow /></a>
          <a className="ab-btn ab-btn-line" href="#ab-letter">{t.hero.secondary}</a>
        </div>
      </header>

      {/* the connected system */}
      <section className="ab-system" aria-label={t.system.caption}>
        <div className="ab-sys" data-rv>
          <svg className="ab-sys-wires" viewBox="0 0 1200 460" aria-hidden="true">
            {[...WIRES, ...TAX_WIRES].map((d, i) => (
              <g key={d}>
                <path className="ab-wire-base" d={d} />
                <path className={`ab-wire-flow${i >= WIRES.length ? " ab-wire-tax" : ""}`} d={d} style={{ "--i": i } as CSSProperties} />
              </g>
            ))}
          </svg>
          <div className="ab-sys-core" style={{ left: "50%", top: pct(200, 460) }}>
            <span className="ab-core-ring" aria-hidden="true" />
            <span className="ab-core-ring ab-core-ring2" aria-hidden="true" />
            <span className="ab-core-box"><Mark className="ab-core-mark" /></span>
            <span className="ab-core-label">{t.system.core}</span>
          </div>
          <ul className="ab-sys-nodes">
            {products.map((p, i) => (
              <li key={p.id} className={`ab-node ab-node-${p.status}`} style={{ left: pct(NODES[i].x, 1200), top: pct(NODES[i].y, 460), "--i": i } as CSSProperties}>
                <i aria-hidden="true" />
                <span>
                  <strong>{p.name}</strong>
                  <em>{status[p.status as keyof typeof status]}</em>
                </span>
              </li>
            ))}
          </ul>
          <ul className="ab-sys-tax">
            {taxChips.map((c, i) => (
              <li key={c} style={{ left: pct(TAX_X[i], 1200), top: pct(420, 460) }}>{c}</li>
            ))}
          </ul>
        </div>
        <p className="ab-sys-caption" data-rv>{t.system.caption}</p>
      </section>

      {/* what is Cystence: a letter */}
      <section className="ab-letter" id="ab-letter">
        <div className="ab-letter-side" data-rv>
          <p className="ab-label">{t.letter.label}</p>
          <Mark className="ab-letter-mark" />
        </div>
        <div className="ab-letter-body">
          <p className="ab-letter-hi" data-rv>{t.letter.greeting}</p>
          {t.letter.paras.map((p, i) => (
            <p key={i} className="ab-letter-p" data-rv>{p}</p>
          ))}
          <p className="ab-letter-sign" data-rv>
            <span className="ab-sign-line" aria-hidden="true" />
            {t.letter.sign}
          </p>
        </div>
      </section>

      {/* who we are */}
      <section className="ab-who">
        <div className="ab-who-grid">
          <div data-rv>
            <p className="ab-label">{t.who.label}</p>
            <h2 className="ab-h2">{t.who.title}</h2>
            <p className="ab-body">{t.who.body}</p>
          </div>
          <ul className="ab-who-list">
            {t.who.items.map((it, i) => (
              <li key={it.t} data-rv style={{ "--i": i } as CSSProperties}>
                <span className="ab-who-num">{pad(i)}</span>
                <div>
                  <h3>{it.t}</h3>
                  <p>{it.b}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <dl className="ab-stats" data-rv>
          {t.who.stats.map((s) => (
            <div key={s.k}>
              <dt>{s.v}</dt>
              <dd>{s.k}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* what we do: product bento */}
      <section className="ab-products" id="ab-products">
        <div className="ab-sec-head" data-rv>
          <p className="ab-label">{t.products.label}</p>
          <h2 className="ab-h2">
            {t.products.title1} <span className="ab-dim">{t.products.title2}</span>
          </h2>
          <p className="ab-body">{t.products.sub}</p>
        </div>
        <ul className="ab-prod-grid">
          {products.map((p, i) => {
            const inner = (
              <>
                <span className={`ab-status ab-status-${p.status}`}>
                  <i aria-hidden="true" />
                  {status[p.status as keyof typeof status]}
                </span>
                <ProductArt kind={p.kind} />
                <strong className="ab-prod-name">{p.name}</strong>
                <span className="ab-prod-body">{p.body}</span>
                {p.href ? <span className="ab-prod-more">{p.cta}<Arrow /></span> : null}
              </>
            );
            return (
              <li key={p.id} className={`ab-prod ab-prod-${p.kind}`} data-rv style={{ "--i": i } as CSSProperties}>
                {p.href ? <a className="ab-prod-in" href={`/${lang}${p.href}`}>{inner}</a> : <div className="ab-prod-in">{inner}</div>}
              </li>
            );
          })}
        </ul>
      </section>

      {/* mission + vision: navy band */}
      <section className="ab-band" data-mission>
        <div className="ab-band-in">
          <p className="ab-label">{t.mission.label}</p>
          <p className="ab-mission-text">
            {words.map((w, i) => (
              <span key={i} className="ab-w">{w} </span>
            ))}
          </p>
          <div className="ab-vision" data-rv>
            <p className="ab-label">{t.mission.visionLabel}</p>
            <p>{t.mission.vision}</p>
          </div>
        </div>
        <Mark className="ab-band-mark" />
      </section>

      {/* how we are changing business tech */}
      <section className="ab-shift">
        <div className="ab-sec-head" data-rv>
          <p className="ab-label">{t.shift.label}</p>
          <h2 className="ab-h2">
            {t.shift.title1} <span className="ab-dim">{t.shift.title2}</span>
          </h2>
        </div>
        <ol className="ab-eras" data-steps>
          {t.shift.eras.map((e, i) => (
            <li key={e.t} className={`ab-era${i === t.shift.eras.length - 1 ? " ab-era-now" : ""}`} style={{ "--i": i } as CSSProperties}>
              <span className="ab-era-n">{pad(i)}</span>
              <h3>{e.t}</h3>
              <p>{e.b}</p>
              <span className="ab-era-bar" aria-hidden="true"><i /></span>
            </li>
          ))}
        </ol>
        <ul className="ab-pillars">
          {t.shift.items.map((it, i) => (
            <li key={it.t} data-rv style={{ "--i": i } as CSSProperties}>
              <span className="ab-dots" aria-hidden="true">
                {DOTS[i].split("").map((d, k) => <i key={k} className={d === "1" ? "on" : undefined} style={{ "--k": k } as CSSProperties} />)}
              </span>
              <h3>{it.t}</h3>
              <p>{it.b}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* closing line */}
      <section className="ab-close" data-rv>
        <Mark className="ab-close-mark" />
        <p className="ab-close-text">
          <span>{t.close.text1}</span> <span className="ab-dim">{t.close.text2}</span>
        </p>
      </section>
    </div>
  );
}
