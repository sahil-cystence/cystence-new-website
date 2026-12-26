import type { Dictionary } from "@/utils/getDictionary";
import NewsletterForm from "./NewsletterForm";
import PixelField from "./PixelField";
import "./about-letter.css";

/* About page: one large serif headline, a letter about who we are and what we do, our vision with three cards,
   and a newsletter sign-up over an interactive gradient. Copy: `companyPages.aboutLetter`.
   Letter paragraphs may contain [text](/path) links; paths get the locale prefix. */
const CARD_COLORS = ["106,169,207", "245,184,0", "0,77,119"];

function Rich({ text, lang }: { text: string; lang: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    return m ? <a key={i} href={`/${lang}${m[2]}`}>{m[1]}</a> : part;
  });
}

export default function AboutLetter({ dict, lang }: { dict: Dictionary; lang: string }) {
  const t = dict.companyPages.aboutLetter;
  return (
    <div className="al cy-keep">
      <section className="al-hero">
        <PixelField kind="hero" seed={4} />
        <div className="al-wrap">
          <h1 className="al-h1">{t.title}</h1>
          <div className="al-letter">
            {t.letter.map((p) => <p key={p}><Rich text={p} lang={lang} /></p>)}
            <p>{t.sign}</p>
          </div>
        </div>
      </section>

      <section className="al-wrap al-vision">
        <h2 className="al-h2">{t.visionTitle}</h2>
        <p className="al-vision-t">{t.vision}</p>
        <ul className="al-cards">
          {t.cards.map((c, i) => (
            <li key={c.title} className="al-card">
              <PixelField kind="card" color={CARD_COLORS[i]} seed={i * 3 + 2} />
              <div className="al-card-copy">
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="al-news" id="newsletter">
        <PixelField kind="news" seed={7} />
        <div className="al-wrap">
          <h2 className="al-h2">{t.news.title1}<br />{t.news.title2}</h2>
          <NewsletterForm t={t.news} />
        </div>
      </section>
    </div>
  );
}
