import type { CSSProperties } from "react";
import "./menu-blog-art.css";

/* Featured card art in the Solutions menu (desktop dropdown and mobile accordions):
   a row of small blog post cards that springs one card to the left every few seconds,
   over a drifting glow, with a light sweep, bobbing cards and pulsing "new" dots.
   Pure CSS, decorative only. Six posts, repeated three times so the row never runs out
   on wide menus; the loop moves exactly six cards, then starts again from the same picture. */
const POSTS: { thumb: string; lines: [number, number]; fresh?: boolean }[] = [
  { thumb: "#6aa9cf", lines: [86, 58], fresh: true },
  { thumb: "#f5b800", lines: [72, 80] },
  { thumb: "#004d77", lines: [90, 46] },
  { thumb: "#cfe3f0", lines: [66, 74], fresh: true },
  { thumb: "#f7d36b", lines: [80, 52] },
  { thumb: "#2f95c6", lines: [70, 64] },
];

export default function MenuBlogArt() {
  const row = [...POSTS, ...POSTS, ...POSTS];
  return (
    <div className="mba" aria-hidden="true">
      <span className="mba-glow" />
      <div className="mba-row">
        {row.map((p, i) => (
          <span key={i} className="mba-post" style={{ "--i": i % 6 } as CSSProperties}>
            {p.fresh ? <em className="mba-new" /> : null}
            <i className="mba-thumb" style={{ background: p.thumb } as CSSProperties} />
            <b style={{ width: `${p.lines[0]}%` }} />
            <b style={{ width: `${p.lines[1]}%` }} />
          </span>
        ))}
      </div>
    </div>
  );
}
