import type { CSSProperties } from "react";
import { BLOG_POSTS, BLOG_UI, FEATURED_SLUGS, getPost, type BlogPost } from "@/data/blog/posts";
import BlogList from "./BlogList";
import BlogReveal from "./BlogReveal";
import { BlogCta, PostCard } from "./parts";
import "./blog.css";

const d = (n: number) => ({ "--d": `${n * 0.08}s` }) as CSSProperties;

/* /[lang]/blog: title, featured trio (one large + two stacked), category tabs over post rows, CTA. */
export default function BlogIndex({ lang }: { lang: string }) {
  const featured = FEATURED_SLUGS.map(getPost).filter((p): p is BlogPost => !!p);
  const [lead, second, third] = featured;

  return (
    <div className="bl bl-index cy-keep">
      <BlogReveal />
      <header className="bl-hero">
        <h1 className="bl-hero-title" data-hero="" style={d(0)}>
          {BLOG_UI.title}
        </h1>
        <p className="bl-hero-sub" data-hero="" style={d(1)} dir="auto">
          {BLOG_UI.sub}
        </p>
      </header>

      <section className="bl-feat" aria-label="Featured posts">
        {lead ? (
          <div className="bl-feat-lead" data-hero="" style={d(2)}>
            <PostCard post={lead} lang={lang} size="lg" />
          </div>
        ) : null}
        <div className="bl-feat-side">
          {second ? (
            <div data-hero="" style={d(3)}>
              <PostCard post={second} lang={lang} size="md" />
            </div>
          ) : null}
          {third ? (
            <div data-hero="" style={d(4)}>
              <PostCard post={third} lang={lang} size="md" cover={false} />
            </div>
          ) : null}
        </div>
      </section>

      <BlogList posts={BLOG_POSTS} lang={lang} />
      <BlogCta lang={lang} />
    </div>
  );
}
