"use client";

import { useMemo, useState } from "react";
import { BLOG_CATEGORIES, type BlogCategory, type BlogPost, type BlogUI } from "@/data/blog/posts";
import { Arrow, Cat, DatePill } from "./parts";

export type BlogRow = Pick<BlogPost, "slug" | "title" | "excerpt" | "category" | "date"> & { minutes: number };
type Filter = "All" | BlogCategory;

/* Category tabs + search over the post rows. Filtering is client-side only. */
export default function BlogList({ posts, lang, ui }: { posts: BlogRow[]; lang: string; ui: BlogUI }) {
  const [cat, setCat] = useState<Filter>("All");
  const [q, setQ] = useState("");
  const tabs: Filter[] = ["All", ...BLOG_CATEGORIES.filter((c) => posts.some((p) => p.category === c))];

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return posts.filter(
      (p) => (cat === "All" || p.category === cat) && (!needle || `${p.title} ${p.excerpt} ${p.category} ${ui.categories[p.category]}`.toLowerCase().includes(needle)),
    );
  }, [posts, cat, q, ui]);

  return (
    <section className="bl-list" id="posts" data-rv="">
      <div className="bl-bar">
        <div className="bl-tabs" role="group" aria-label={ui.filterLabel}>
          {tabs.map((t) => (
            <button key={t} type="button" className="bl-tab" aria-pressed={cat === t} onClick={() => setCat(t)}>
              {t === "All" ? ui.all : ui.categories[t]}
            </button>
          ))}
        </div>
        <label className="bl-search">
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="7" cy="7" r="5" />
            <path d="M11 11l3.5 3.5" strokeLinecap="round" />
          </svg>
          <span className="bl-sr">{ui.search}</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={ui.search} />
        </label>
      </div>

      <ul className="bl-rows">
        {shown.map((p) => (
          <li key={p.slug}>
            <a className="bl-row" href={`/${lang}/blog/${p.slug}`}>
              <Cat>{ui.categories[p.category]}</Cat>
              <DatePill iso={p.date} lang={lang} />
              <span className="bl-row-title">
                {p.title}
              </span>
              <span className="bl-row-time">
                {p.minutes} {ui.minRead}
                <Arrow />
              </span>
            </a>
          </li>
        ))}
      </ul>
      {shown.length === 0 ? <p className="bl-empty">{ui.noResults}</p> : null}
    </section>
  );
}
