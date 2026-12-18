"use client";

import { useEffect, useState } from "react";

type Item = { id: string; title: string };

/* Sticky "On this page" list for the legal documents. Highlights the section being read. */
export default function LegalToc({ label, items }: { label: string; items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setActive(seen[0].target.id);
      },
      // a section counts as "being read" while it crosses the upper third of the screen
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav className="lg-toc" aria-label={label}>
      <p className="lg-toc-cap" dir="auto">
        {label}
      </p>
      <ol>
        {items.map((it, i) => (
          <li key={it.id}>
            <a href={`#${it.id}`} className={it.id === active ? "on" : undefined} aria-current={it.id === active ? "true" : undefined}>
              <span className="lg-toc-num">{String(i + 1).padStart(2, "0")}</span>
              <span dir="auto">{it.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
