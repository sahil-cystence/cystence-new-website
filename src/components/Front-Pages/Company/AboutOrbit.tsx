import type { Dictionary } from "@/utils/getDictionary";
import AboutOrbitMotion from "./AboutOrbitMotion";
import { CardArt, Icon, LogoBadge } from "./AboutOrbitArt";
import HeroWaves from "./HeroWaves";
import "./about-orbit.css";

/* About page. Order: pinned hero where scrolling zooms into the logo and through it, what we do (three cards), who we are, our vision,
   the team in three cards, our mission (text and three points), the whole story of Cystence as one
   paragraph whose words flip in, and a checklist card with the demo button. Copy: `companyPages.aboutOrbit`. */
/* photos of the team cards, in the order of `team.cards`; null shows a placeholder until a photo is supplied */
const PHOTOS = ["syed-bhawal", null, "ali-bazam"];
const Tag = ({ children }: { children: string }) => <span className="ao-tag"><i aria-hidden="true" />{children}</span>;
const Text = ({ body }: { body: string[] }) => <div className="ao-text" data-rv="">{body.map((x) => <p key={x}>{x}</p>)}</div>;

export default function AboutOrbit({ dict, lang }: { dict: Dictionary; lang: string }) {
  const t = dict.companyPages.aboutOrbit;
  const href = (h: string) => `/${lang}${h}`;
  return (
    <div className="ao cy-keep">
      <section>
        <div className="ao-pin" data-pin="">
          <div className="ao-stage">
            {/* the badge comes first so the zooming logo, drawn on the canvas, sits on top of its circle */}
            <LogoBadge />
            <HeroWaves />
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
        <h2 className="ao-h">{t.whoLabel}</h2>
        <Text body={t.who} />
        <a className="ao-btn" href={href("/products")}>{t.whoCta}</a>
      </section>

      <section className="ao-mid ao-vision">
        <h2 className="ao-h">{t.vision.title}</h2>
        <Text body={t.vision.body} />
      </section>

      <section className="ao-light">
        <div className="ao-arc" aria-hidden="true" />
        <div className="ao-head" data-rv=""><Tag>{t.team.tag}</Tag><h2 className="ao-h">{t.team.title}</h2></div>
        <ul className="ao-people">
          {t.team.cards.map((c, i) => (
            <li key={c.title} className="ao-person" data-rv="">
              <div className="ao-quote"><p>{c.quote}</p></div>
              <div className="ao-id">
                <div className="ao-pic">
                  {PHOTOS[i] ? (
                    /* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed for this card */
                    <img className="ao-photo" src={`/images/team/${PHOTOS[i]}.webp`} alt={c.title} width={880} height={1158} loading="lazy" decoding="async" />
                  ) : (
                    <div className="ao-photo ao-photo-ph" aria-hidden="true">
                      <svg viewBox="0 0 100 100"><circle cx="50" cy="40" r="17" /><path d="M14 100c0-21 16-36 36-36s36 15 36 36Z" /></svg>
                    </div>
                  )}
                </div>
                <h3>{c.title}</h3><p>{c.role}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="ao-goal">
          <div className="ao-goal-top" data-rv="">
            <div><Tag>{t.missionLabel}</Tag><h2 className="ao-h">{t.goal.title}</h2></div>
            <div className="ao-goal-text">{t.goal.body.map((x) => <p key={x}>{x}</p>)}</div>
          </div>
          <ul className="ao-points">
            {t.goal.points.map((x, i) => (
              <li key={x.title} data-rv=""><span className={`ao-ico ao-ico-${i}`}><Icon n={i} /></span><h3>{x.title}</h3><p>{x.body}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <div className="ao-deep">
        <div className="ao-dusk" aria-hidden="true" />
        <section className="ao-story" data-story="">
          <div className="ao-story-in">
            <Tag>{t.story.tag}</Tag>
            {/* product names hold a no-break space, so they flip as one piece and keep their order in Arabic and Urdu */}
            <p className="ao-story-text">{t.story.body.split(" ").map((w, i) => <span key={i}><span className="ao-flip">{w}</span> </span>)}</p>
          </div>
        </section>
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
