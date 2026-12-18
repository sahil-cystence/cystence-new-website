import type { CSSProperties } from "react";
import { BLOG_POSTS, FEATURED_SLUGS, getPost, type BlogPost, type BlogUI } from "@/data/blog/posts";
import BlogList from "./BlogList";
import BlogReveal from "./BlogReveal";
import { BlogCta, PostCard } from "./parts";
import "./blog.css";

const d = (n: number) => ({ "--d": `${n * 0.08}s` }) as CSSProperties;

/* /[lang]/blog: title, featured trio (one large + two stacked), category tabs over post rows, CTA. */
export default function BlogIndex({ lang, ui }: { lang: string; ui: BlogUI }) {
  const featured = FEATURED_SLUGS.map(getPost).filter((p): p is BlogPost => !!p);
  const [lead, second, third] = featured;

  return (
    <div className="bl bl-index cy-keep">
      <BlogReveal />
      <header className="bl-hero">
        <h1 className="bl-hero-title" data-hero="" style={d(0)}>
          {ui.title}
        </h1>
        <p className="bl-hero-sub" data-hero="" style={d(1)} dir="auto">
          {ui.sub}
        </p>
        {ui.articlesNote ? (
          <p className="bl-hero-note" data-hero="" style={d(1)} dir="auto">
            {ui.articlesNote}
          </p>
        ) : null}
      </header>

      <section className="bl-feat" aria-label={ui.featured}>
        {lead ? (
          <div className="bl-feat-lead" data-hero="" style={d(2)}>
            <PostCard post={lead} lang={lang} ui={ui} size="lg" />
          </div>
        ) : null}
        <div className="bl-feat-side">
          {second ? (
            <div data-hero="" style={d(3)}>
              <PostCard post={second} lang={lang} ui={ui} size="md" />
            </div>
          ) : null}
          {third ? (
            <div data-hero="" style={d(4)}>
              <PostCard post={third} lang={lang} ui={ui} size="md" cover={false} />
            </div>
          ) : null}
        </div>
      </section>

      <BlogList posts={BLOG_POSTS} lang={lang} ui={ui} />
      <BlogCta lang={lang} ui={ui} />
    </div>
  );
}
