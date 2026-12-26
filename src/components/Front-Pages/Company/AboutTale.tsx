import type { Dictionary } from "@/utils/getDictionary";
import Arrow from "../Products/Arrow";
import Lineup from "../Products/Lineup";
import ProductsReveal from "../Products/ProductsReveal";
import AboutArt from "./AboutArt";
import "../Products/products.css";
import "./about-tale.css";

/* About page body (the hero is the shared PageHero). It uses the Products page's tokens, type, buttons and
   cards (products.css, `.pp`); about-tale.css only adds the story layout. Order: the old way in four
   illustrated cards, why Cystence started (navy band), one sale entered once, what comes next, the
   mission, the product line-up, who we are, and a closing card. */
export default function AboutTale({ dict, lang }: { dict: Dictionary; lang: string }) {
  const t = dict.companyPages.aboutTale;
  const href = (h: string) => `/${lang}${h}`;
  const [idea, sale, next, bye] = t.scenes.slice(4);
  const copy = ([lead, ...rest]: string[]) => (
    <>
      <h3 className="at-lead">{lead}</h3>
      {rest.map((p) => <p key={p} className="at-p">{p}</p>)}
    </>
  );
  return (
    <div className="pp pp-body at cy-keep">
      <section id="story" className="pp-sec">
        <div className="at-head" data-rv="">
          <span className="pp-eyebrow">{t.old.eyebrow}</span>
          <h2 className="pp-h2"><span>{t.old.title1}</span><span className="pp-h2-mute">{t.old.title2}</span></h2>
        </div>
        <ol className="at-grid">
          {t.scenes.slice(0, 4).map((s, n) => (
            <li key={n} className="at-card" data-rv="">
              <AboutArt n={n} labels={t.labels} />
              <div className="at-card-copy">{copy(s)}</div>
            </li>
          ))}
        </ol>
      </section>

      <section className="at-wide at-navy" data-rv="">
        <div className="at-wide-copy">
          <span className="pp-eyebrow pp-eyebrow-inv">{t.eyebrow}</span>
          <h2 className="pp-h2">{idea[0]}</h2>
          {idea.slice(1).map((p) => <p key={p} className="at-p">{p}</p>)}
        </div>
        <AboutArt n={4} labels={t.labels} />
      </section>

      <section className="at-wide at-warm at-flip" data-rv="">
        <div className="at-wide-copy">
          <span className="pp-eyebrow">Finards Lite</span>
          <h2 className="pp-h2">{sale[0]}</h2>
          {sale.slice(1).map((p) => <p key={p} className="at-p">{p}</p>)}
          <a className="pp-btn pp-btn-dark at-cta" href={href("/finards-lite")}>{dict.companyPages.about.build.items[0].cta}<Arrow /></a>
        </div>
        <AboutArt n={5} labels={t.labels} />
      </section>

      <section className="at-mission" data-rv="">
        <span className="pp-eyebrow">{t.missionLabel}</span>
        <p className="at-mission-t">{t.mission}</p>
      </section>

      <section className="at-wide at-warm at-bleed" data-rv="">
        <div className="at-wide-copy">
          <span className="pp-eyebrow">{t.buildTitle}</span>
          <h2 className="pp-h2">{next[0]}</h2>
          {next.slice(1).map((p) => <p key={p} className="at-p">{p}</p>)}
        </div>
        <AboutArt n={6} labels={t.labels} />
      </section>

      <Lineup t={dict.productsPage.lineup} href={href} />

      <section className="at-wide at-warm at-flip at-bleed at-last" data-rv="">
        <div className="at-wide-copy">
          <span className="pp-eyebrow">{t.whoTitle}</span>
          <h2 className="pp-h2">{bye[0]}</h2>
          <p className="at-p">{t.who}</p>
          <p className="at-p">{bye[1]}</p>
          <div className="pp-ctas pp-ctas-start at-cta">
            <a className="pp-btn pp-btn-dark" href={href("/demo")}>{t.demo}<Arrow /></a>
            <a className="pp-btn pp-btn-light" href={href("/careers")}>{t.joinLink}</a>
          </div>
        </div>
        <AboutArt n={7} labels={t.labels} />
      </section>
      <ProductsReveal />
    </div>
  );
}
