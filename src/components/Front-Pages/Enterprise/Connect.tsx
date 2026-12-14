"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, usePrefersReducedMotion } from "./useStage";

/* real brand logos (public/icons/tools), same order as dict connect.tiles */
const ICONS = ["google-docs.webp", "excel.svg", "google-sheets.webp", "gmail.svg", "outlook.webp", "slack.svg", "microsoft-teams.webp", "google-drive.webp"];
/* 5 x 4 grid; the morphing block covers columns 2-3, rows 1-2. */
const FREE = Array.from({ length: 20 }, (_, i) => i).filter((i) => {
  const c = i % 5;
  const r = Math.floor(i / 5);
  return !(c >= 2 && c <= 3 && r >= 1 && r <= 2);
});
const START = [1, 4, 5, 6, 9, 15, 17, 19];

/*
 * Integration tiles that keep rearranging around a morphing brand block: every 1.4 s one tile
 * glides to a free neighbouring cell. The block's inner shape morphs square <-> hexagon while
 * turning, and a hexagon outline pulses outwards.
 */
export default function ConnectArt({ labels }: { labels: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = usePrefersReducedMotion();
  const [cells, setCells] = useState(START);
  const [seen, setSeen] = useState(false);
  if (inView && !seen) setSeen(true);
  const turn = useRef(0);

  /* every 1.4 s one tile glides to a free neighbouring cell (falls back to any free cell) */
  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => {
      const who = turn.current % ICONS.length;
      turn.current += 3;
      const k = turn.current;
      setCells((cur) => {
        const c = cur[who] % 5;
        const r = Math.floor(cur[who] / 5);
        const free = FREE.filter((x) => !cur.includes(x));
        const near = free.filter((x) => Math.abs((x % 5) - c) + Math.abs(Math.floor(x / 5) - r) === 1);
        const pool = near.length ? near : free;
        const next = [...cur];
        next[who] = pool[k % pool.length];
        return next;
      });
    }, 1400);
    return () => clearInterval(id);
  }, [inView, reduce]);

  return (
    <div className={`nv-conn-art${seen || reduce ? " seen" : ""}`} ref={ref}>
      {ICONS.map((ic, i) => (
        <div key={ic} className="nv-conn-cell" style={{ transform: `translate(${(cells[i] % 5) * 100}%, ${Math.floor(cells[i] / 5) * 100}%)`, ["--k" as string]: i }}>
          <div className="nv-conn-tile">
            {/* eslint-disable-next-line @next/next/no-img-element -- small static brand logo */}
            <img className="nv-logo" src={`/icons/tools/${ic}`} alt="" width={40} height={40} draggable={false} />
            <span dir="auto">{labels[i]}</span>
          </div>
        </div>
      ))}
      <div className="nv-conn-block" aria-hidden="true">
        <svg viewBox="0 0 314 296" preserveAspectRatio="none">
          <rect width="314" height="296" fill="#e0a600" />
          <path d="M78 0h158l78 148-78 148H78L0 148z" fill="#f5b800" />
          <path className="nv-conn-ring" d="M78 0h158l78 148-78 148H78L0 148z" />
          <g className="nv-conn-spin">
            <path className="nv-conn-morph" d="M97 88L217 88L217 148L217 208L97 208L97 148Z" />
          </g>
        </svg>
      </div>
    </div>
  );
}
