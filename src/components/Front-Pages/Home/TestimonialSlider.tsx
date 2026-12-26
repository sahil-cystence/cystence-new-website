"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/utils/getDictionary";
import { uiLabels } from "@/config/uiLabels";
import "./testimonial-slider.css";

/* Testimonials as a slider: one testimonial at a time, moved with the arrows, the dots, a swipe or
   the arrow keys. It advances on its own every few seconds and pauses while the pointer or keyboard
   focus is on it, and when the visitor prefers reduced motion. Each slide keeps the earlier
   testimonial design (photo and company tile, quote, name and company, button). */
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
const AUTOPLAY_MS = 6000;

const Arrow = ({ back }: { back?: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true" style={back ? { transform: "scaleX(-1)" } : undefined}>
    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function TestimonialSlider({ dict, lang }: { dict: Dictionary; lang: string }) {
  const t = dict.home.testimonials;
  const items = t.items.map((it, i) => ({ ...it, photo: PHOTOS[i % PHOTOS.length], cta: t.cta[i % t.cta.length] }));
  const n = items.length;
  const rtl = lang === "ar" || lang === "ur";
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const swipe = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback((i: number) => setIndex(((i % n) + n) % n), [n]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, go]);

  return (
    <section
      className="tm cy-keep"
      aria-roledescription="carousel"
      aria-label={uiLabels(lang).testimonials}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false); }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
    >
      {/* the track always runs left to right, so the arrows mean the same on RTL pages */}
      <div
        className="tm-viewport"
        dir="ltr"
        onPointerDown={(e) => { swipe.current = { x: e.clientX, y: e.clientY }; }}
        onPointerUp={(e) => {
          const s = swipe.current; swipe.current = null;
          if (!s) return;
          const dx = e.clientX - s.x;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(index + (dx < 0 ? 1 : -1));
        }}
      >
        <ul className="tm-track" style={{ transform: `translateX(${-index * 100}%)` }}>
          {items.map((it, i) => (
            <li
              className="tm-slide"
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${n}`}
              aria-hidden={i !== index || undefined}
              inert={i !== index}
            >
              <div className="tm-card" dir={rtl ? "rtl" : "ltr"}>
                <div className="tm-tile">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="tm-photo" src={it.photo} alt={it.name} width={100} height={100} decoding="async" draggable={false} />
                  <span className="tm-tile-company">{it.company}</span>
                </div>
                <div className="tm-body">
                  <h4 className="framer-text framer-styles-preset-1n78jgd tm-quote">“{it.quote}”</h4>
                  <p className="framer-text framer-styles-preset-178ep3v tm-source">
                    <span className="tm-name">{it.name}</span>
                    <span className="tm-meta">{it.role}, <span className="tm-company">{it.company}</span></span>
                  </p>
                  <a className="tm-cta" href={`/${lang}/finards-lite`}>
                    {it.cta}
                    <Arrow back={rtl} />
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="tm-controls" dir="ltr">
        <button type="button" className="tm-arrow" aria-label={t.prev} onClick={() => go(index - 1)}><Arrow back /></button>
        <div className="tm-dots">
          {items.map((it, i) => (
            <button
              type="button"
              key={i}
              className="tm-dot"
              aria-label={`${t.goTo} ${i + 1}: ${it.name}`}
              aria-current={i === index || undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" className="tm-arrow" aria-label={t.next} onClick={() => go(index + 1)}><Arrow /></button>
      </div>
    </section>
  );
}
