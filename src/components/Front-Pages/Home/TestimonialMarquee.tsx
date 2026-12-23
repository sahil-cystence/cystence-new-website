import type { Dictionary } from "@/utils/getDictionary";
import "./testimonial-marquee.css";

/* Testimonials as an endless, full-width marquee. Each card keeps the earlier testimonial design
   (photo and company tile, quote, name and company, button) and reuses the Framer text presets so
   the type matches the rest of the page. The cards are rendered twice and the track slides left by
   exactly one copy, so the loop has no seam. Hover pauses it; reduced motion shows a static row. */
/* One photo per testimonial, in the same order as home.testimonials.items in the dictionaries.
   PLACEHOLDER testimonials: names, companies and quotes are sample copy; replace them with real
   customer quotes (and photos you hold a licence for) before launch. */
const PHOTOS = [
  "/framer/images/pBcYL4P2uQ3WruVjWyov6zJ8WzY.png?scale-down-to=512&width=800&height=800",
  "/framer/images/x2dG73LmfKzpBoQJlJK2kM97ogc.png?scale-down-to=512&width=1254&height=1254",
  "/testimonials/daniel-weber.webp",
  "/testimonials/mei-lin-tan.webp",
  "/testimonials/sophie-laurent.webp",
  "/testimonials/clara-novak.webp",
  "/testimonials/marco-rossi.webp",
  "/testimonials/james-okafor.webp",
];

export default function TestimonialMarquee({ dict, lang }: { dict: Dictionary; lang: string }) {
  const t = dict.home.testimonials;
  const items = t.items.map((it, i) => ({ ...it, photo: PHOTOS[i % PHOTOS.length], cta: t.cta[i % t.cta.length] }));
  const copy = (k: number) => (
    <ul className="tm-row" key={k} aria-hidden={k > 0 || undefined}>
      {items.map((it, i) => (
        <li className="tm-card" key={i}>
          <div className="tm-tile">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="tm-photo" src={it.photo} alt={k > 0 ? "" : it.name} width={100} height={100} decoding="async" />
            <span className="tm-tile-company">{it.company}</span>
          </div>
          <div className="tm-body">
            <h4 dir="auto" className="framer-text framer-styles-preset-1n78jgd tm-quote">“{it.quote}”</h4>
            <p className="framer-text framer-styles-preset-178ep3v tm-source">
              <span className="tm-name">{it.name}</span>
              <span className="tm-meta">{it.role}, <span className="tm-company">{it.company}</span></span>
            </p>
            <a className="tm-cta" href={`/${lang}/finards-lite`} tabIndex={k > 0 ? -1 : undefined}>
              {it.cta}
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
  return (
    <section className="tm cy-keep" aria-label="Testimonials">
      <div className="tm-viewport" dir="ltr">
        <div className="tm-track">{[0, 1].map(copy)}</div>
      </div>
    </section>
  );
}
