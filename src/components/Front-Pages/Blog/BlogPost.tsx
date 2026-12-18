import type { CSSProperties } from "react";
import { formatDate, getHeadings, getRelated, readingTime, slugify, type BlogBlock, type BlogPost as Post, type BlogUI } from "@/data/blog/posts";
import BlogReveal from "./BlogReveal";
import Cover from "./Cover";
import Toc from "./Toc";
import { Arrow, BlogCta, PostCard, Rich } from "./parts";
import "./blog.css";

const d = (n: number) => ({ "--d": `${n * 0.08}s` }) as CSSProperties;

function Block({ b }: { b: BlogBlock }) {
  switch (b.t) {
    case "p":
      return (
        <p dir="auto">
          <Rich text={b.text} />
        </p>
      );
    case "h2": {
      const id = slugify(b.text);
      return (
        <h2 id={id} dir="auto">
          <a href={`#${id}`}>
            {b.text}
            <span className="bl-hash" aria-hidden="true">
              #
            </span>
          </a>
        </h2>
      );
    }
    case "h3":
      return <h3 dir="auto">{b.text}</h3>;
    case "ul":
    case "ol": {
      const Tag = b.t;
      return (
        <Tag>
          {b.items.map((it, i) => (
            <li key={i} dir="auto">
              <Rich text={it} />
            </li>
          ))}
        </Tag>
      );
    }
    case "quote":
      return (
        <figure className="bl-quote">
          <blockquote dir="auto">
            <p>{b.text}</p>
          </blockquote>
          <span className="bl-quote-sh" aria-hidden="true" />
        </figure>
      );
    case "callout":
      return (
        <aside className="bl-callout">
          <span className="bl-callout-ic" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <circle cx="8" cy="8" r="6.4" />
              <path d="M8 7.2v3.6M8 5.1v.1" />
            </svg>
          </span>
          <div>
            <p className="bl-callout-title" dir="auto">
              {b.title}
            </p>
            <p dir="auto">
              <Rich text={b.text} />
            </p>
          </div>
        </aside>
      );
  }
}

/* /[lang]/blog/[slug]: breadcrumb, title, meta, cover, body with sticky contents rail, related posts, CTA. */
export default function BlogPost({ post, lang, ui: t }: { post: Post; lang: string; ui: BlogUI }) {
  const headings = getHeadings(post);
  const related = getRelated(post);

  return (
    <div className="bl bl-post cy-keep">
      <BlogReveal />
      <header className="bl-post-head">
        <nav className="bl-crumb" aria-label={t.breadcrumb} data-hero="" style={d(0)}>
          <i aria-hidden="true">‹</i>
          <a href={`/${lang}/blog`}>{t.blog}</a>
          <span aria-hidden="true">/</span>
          <span>{t.categories[post.category]}</span>
          <i aria-hidden="true">›</i>
        </nav>
        <h1 className="bl-post-title" dir="auto" data-hero="" style={d(1)}>
          {post.title}
        </h1>
        <p className="bl-post-meta" data-hero="" style={d(2)}>
          <span>{post.author}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>
            {readingTime(post)} {t.minRead}
          </span>
        </p>
      </header>

      <div className="bl-post-cover" data-hero="" style={d(3)}>
        <Cover kind={post.cover} />
      </div>

      <div className="bl-post-grid">
        <article className="bl-prose">
          <p className="bl-lede" dir="auto">
            {post.excerpt}
          </p>
          {post.body.map((b, i) => (
            <Block key={i} b={b} />
          ))}
          <a className="bl-back" href={`/${lang}/blog`}>
            <span className="bl-back-ic" aria-hidden="true">
              <Arrow />
            </span>
            {t.backToBlog}
          </a>
        </article>
        <aside className="bl-rail">
          <div className="bl-rail-in">
            <Toc items={headings} label={t.contents} />
            <a className="bl-rail-cta" href={`/${lang}/finards-lite`}>
              <span className="bl-rail-cta-title">{t.sideCtaTitle}</span>
              <span className="bl-rail-cta-link">
                {t.sideCtaLink}
                <i aria-hidden="true">›</i>
              </span>
              <span className="bl-rail-cta-corner" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>

      <section className="bl-related" data-rv="">
        <div className="bl-related-head">
          <h2 className="bl-h2">{t.related}</h2>
          <a className="bl-link" href={`/${lang}/blog`}>
            {t.allPosts}
            <Arrow />
          </a>
        </div>
        <div className="bl-related-grid">
          {related.map((p) => (
            <PostCard key={p.slug} post={p} lang={lang} ui={t} size="sm" />
          ))}
        </div>
      </section>

      <BlogCta lang={lang} ui={t} />
    </div>
  );
}
