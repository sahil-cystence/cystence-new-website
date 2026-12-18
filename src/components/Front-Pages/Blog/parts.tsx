import type { ReactNode } from "react";
import { formatDate, readingTime, type BlogPost, type BlogUI } from "@/data/blog/posts";
import Cover from "./Cover";

/* Small pieces shared by the index and the post page. */

export function Cat({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={`bl-cat ${className ?? ""}`}>
      <i aria-hidden="true">‹</i>
      {children}
      <i aria-hidden="true">›</i>
    </span>
  );
}

export function DatePill({ iso }: { iso: string }) {
  return (
    <time className="bl-date" dateTime={iso}>
      {formatDate(iso)}
    </time>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg className={`bl-arrow ${className ?? ""}`} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 7h10M8 3l4 4-4 4" />
    </svg>
  );
}

/** Renders **bold** spans inside a content string. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) => (p.startsWith("**") && p.endsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : p))}
    </>
  );
}

/** Bordered post card (featured block and related posts). */
export function PostCard({ post, lang, ui, cover = true, size = "md", className }: { post: BlogPost; lang: string; ui: BlogUI; cover?: boolean; size?: "lg" | "md" | "sm"; className?: string }) {
  return (
    <article className={`bl-card bl-card-${size} ${cover ? "" : "bl-card-plain"} ${className ?? ""}`}>
      <a href={`/${lang}/blog/${post.slug}`} className="bl-card-in">
        {cover ? (
          <div className="bl-card-cover">
            <Cover kind={post.cover} />
          </div>
        ) : null}
        <div className="bl-card-body">
          <div className="bl-card-meta">
            <Cat>{ui.categories[post.category]}</Cat>
            <DatePill iso={post.date} />
          </div>
          <h3 className="bl-card-title" dir="auto">
            {post.title}
          </h3>
          {size === "lg" ? (
            <p className="bl-card-ex" dir="auto">
              {post.excerpt}
            </p>
          ) : null}
          <span className="bl-card-more">
            {readingTime(post)} {ui.minRead}
            <Arrow />
          </span>
        </div>
      </a>
    </article>
  );
}

/** Closing band on both pages: links to the demo and the free trial, no form. */
export function BlogCta({ lang, ui: t }: { lang: string; ui: BlogUI }) {
  return (
    <section className="bl-cta" data-rv="">
      <div className="bl-cta-copy">
        <p className="bl-eyebrow">{t.ctaEyebrow}</p>
        <h2 className="bl-cta-title" dir="auto">
          {t.ctaTitle}
        </h2>
        <p className="bl-cta-body" dir="auto">
          {t.ctaBody}
        </p>
        <div className="bl-cta-btns">
          <a className="bl-btn bl-btn-dark" href={`/${lang}/demo`}>
            {t.ctaPrimary}
            <Arrow />
          </a>
          <a className="bl-btn bl-btn-light" href={`/${lang}/free-trial`}>
            {t.ctaSecondary}
          </a>
        </div>
      </div>
      <div className="bl-cta-art" aria-hidden="true">
        <span className="bl-cta-sh bl-cta-sh1" />
        <span className="bl-cta-sh bl-cta-sh2" />
        <span className="bl-cta-sh bl-cta-sh3" />
        <span className="bl-cta-sh bl-cta-sh4" />
      </div>
    </section>
  );
}
