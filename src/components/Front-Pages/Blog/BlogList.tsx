"use client";

import { useMemo, useState } from "react";
import { BLOG_CATEGORIES, BLOG_UI, readingTime, type BlogCategory, type BlogPost } from "@/data/blog/posts";
import { Arrow, Cat, DatePill } from "./parts";

type Filter = "All" | BlogCategory;

/* Category tabs + search over the post rows. Filtering is client-side only. */
export default function BlogList({ posts, lang }: { posts: BlogPost[]; lang: string }) {
  const [cat, setCat] = useState<Filter>("All");
  const [q, setQ] = useState("");
  const tabs: Filter[] = ["All", ...BLOG_CATEGORIES.filter((c) => posts.some((p) => p.category === c))];

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return posts.filter(
      (p) => (cat === "All" || p.category === cat) && (!needle || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(needle)),
    );
  }, [posts, cat, q]);

  return (
    <section className="bl-list" id="posts" data-rv="">
      <div className="bl-bar">
        <div className="bl-tabs" role="group" aria-label={BLOG_UI.filterLabel}>
          {tabs.map((t) => (
            <button key={t} type="button" className="bl-tab" aria-pressed={cat === t} onClick={() => setCat(t)}>
              {t === "All" ? BLOG_UI.all : t}
            </button>
          ))}
        </div>
        <label className="bl-search">
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="7" cy="7" r="5" />
            <path d="M11 11l3.5 3.5" strokeLinecap="round" />
          </svg>
          <span className="bl-sr">{BLOG_UI.search}</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={BLOG_UI.search} />
        </label>
      </div>

      <ul className="bl-rows">
        {shown.map((p) => (
          <li key={p.slug}>
            <a className="bl-row" href={`/${lang}/blog/${p.slug}`}>
              <Cat>{p.category}</Cat>
              <DatePill iso={p.date} />
              <span className="bl-row-title" dir="auto">
                {p.title}
              </span>
              <span className="bl-row-time">
                {readingTime(p)} {BLOG_UI.minRead}
                <Arrow />
              </span>
            </a>
          </li>
        ))}
      </ul>
      {shown.length === 0 ? <p className="bl-empty">{BLOG_UI.noResults}</p> : null}
    </section>
  );
}
