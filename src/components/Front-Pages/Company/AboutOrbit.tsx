import type { Dictionary } from "@/utils/getDictionary";
import AboutOrbitMotion from "./AboutOrbitMotion";
import { CardArt, Icon, LogoBadge, ShapeArt, Strand } from "./AboutOrbitArt";
import HeroWaves from "./HeroWaves";
import "./about-orbit.css";

/* About page. Order: pinned hero where scrolling zooms into the logo and through it, what we do (three cards), who we are, our vision,
   the team in three cards, what we believe (four letter tiles spelling a word), how we are changing business software
   (accordion), our mission and a checklist card with the demo button. Copy: `companyPages.aboutOrbit`. */
const Tag = ({ children }: { children: string }) => <span className="ao-tag"><i aria-hidden="true" />{children}</span>;
const Say = ({ text }: { text: string }) => (
  <p className="ao-say" data-say="">{text.split(" ").map((w, i) => <span key={i}><span className="ao-w">{w}</span> </span>)}</p>
);

export default function AboutOrbit({ dict, lang }: { dict: Dictionary; lang: string }) {
  const t = dict.companyPages.aboutOrbit;
  const href = (h: string) => `/${lang}${h}`;
  return (
    <div className="ao cy-keep">
      <section>
        <div className="ao-pin" data-pin="">
          <div className="ao-stage">
            <HeroWaves />
            <LogoBadge />
            <div className="ao-title ao-title-1">
              <p className="ao-kicker ao-grad">{t.hero.kicker}</p>
              <h1 className="ao-h">{t.hero.title}</h1>
            </div>
            <div className="ao-title ao-title-2">
              <Tag>{t.offer.tag}</Tag>
              <h2 className="ao-h">{t.offer.title}</h2>
            </div>
          </div>
        </div>
        <ul className="ao-cards">
          {t.offer.cards.map((c, i) => (
            <li key={c.title} className="ao-card"><CardArt n={i} /><h3>{c.title}</h3><p>{c.body}</p></li>
          ))}
        </ul>
      </section>

      <section className="ao-mid">
        <Strand n={0} />
        <p className="ao-label">{t.whoLabel}</p>
        <Say text={t.who} />
        <a className="ao-btn" href={href("/products")}>{t.whoCta}</a>
      </section>

      <section className="ao-mid ao-vision">
        <Strand n={1} />
        <h2 className="ao-h">{t.vision.title}</h2>
        <p className="ao-sub">{t.vision.body}</p>
      </section>

      <section className="ao-light">
        <div className="ao-arc" aria-hidden="true" />
        <div className="ao-head" data-rv=""><Tag>{t.team.tag}</Tag><h2 className="ao-h">{t.team.title}</h2></div>
        <ul className="ao-people">
          {t.team.cards.map((c, i) => (
            <li key={c.title} className="ao-person" data-rv="">
              <div className="ao-quote"><p>{c.quote}</p></div>
              <div className="ao-id"><div className="ao-pic"><ShapeArt n={i} /></div><h3>{c.title}</h3><p>{c.role}</p></div>
            </li>
          ))}
        </ul>
        <div className="ao-head ao-head-2" data-rv=""><Tag>{t.values.tag}</Tag><h2 className="ao-h ao-h-l">{t.values.title}</h2></div>
        <ul className="ao-tiles" data-rv="">
          {t.values.items.map((v) => (
            <li key={v.letter + v.text}>
              <button type="button" className="ao-tile" aria-label={v.text}>
                <b aria-hidden="true">{v.letter}</b><span aria-hidden="true"><em>{v.text}</em></span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <div className="ao-deep">
        <div className="ao-dusk" aria-hidden="true" />
        <section className="ao-how">
          <div className="ao-head" data-rv="">
            <Tag>{t.how.tag}</Tag>
            <h2 className="ao-h">{t.how.title1}<br /><span className="ao-grad">{t.how.title2}</span></h2>
            <p className="ao-sub">{t.how.sub}</p>
          </div>
          <div className="ao-acc" data-rv="">
            {t.how.items.map((x, i) => (
              <details key={x.title} name="ao-how">
                <summary>
                  <span className={`ao-ico ao-ico-${i}`}><Icon n={i} /></span><span>{x.title}</span>
                  <span className="ao-arrow"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 3V13M4 9l4 4l4-4" /></svg></span>
                </summary>
                <p>{x.body}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="ao-mid ao-mission"><Strand n={2} /><p className="ao-label">{t.missionLabel}</p><Say text={t.mission} /></section>
        <section className="ao-fit" data-rv="">
          <div className="ao-fit-copy">
            <Tag>{t.fit.tag}</Tag>
            <h2 className="ao-h">{t.fit.title1}<br /><span className="ao-grad">{t.fit.title2}</span></h2>
            <a className="ao-btn" href={href("/demo")}>{t.fit.cta}</a>
          </div>
          <div className="ao-list">
            <h3>{t.fit.listTitle}</h3>
            <ul>{t.fit.list.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </section>
      </div>

      <AboutOrbitMotion />
    </div>
  );
}
