import type { CSSProperties } from "react";
import type { Dictionary } from "@/utils/getDictionary";
import MeetStage from "./MeetStage";
import { MARK_PARTS, MARK_STROKE } from "./meetMark";
import "./meet.css";

type T = Dictionary["finardsLite"]["product"]["meet"];

/* Chip leaves: each stroke of the mark slides in from its own corner. The mark is one colour,
   the same ink as the "Finards Lite" word beside it (set on .sy-meet-leaf). */
const LEAVES = [
  { part: 0, dx: -1, dy: -1 },
  { part: 2, dx: -1, dy: 1 },
  { part: 3, dx: 1, dy: -1 },
  { part: 1, dx: 1, dy: 1 },
];

/* 1. "Meet [mark] Finards Lite" card (Symmetry: Meet Sym). */
export default function Meet({ t }: { t: T }) {
  return (
    <section id="overview" className="fp-sec sy-meet" aria-labelledby="sy-meet-title">
      <div className="sy-meet-card" data-sy-rv="">
        <div className="sy-meet-copy">
          <h2 id="sy-meet-title" className="sy-meet-title" data-sy-rv="">
            <span className="sy-meet-first">
              <span className="sy-meet-word">
                <span>{t.meet}</span>
              </span>{" "}
              <span className="sy-meet-chip">
                {LEAVES.map((l, i) => (
                  <span key={l.part} className="sy-meet-leaf" aria-hidden="true" style={{ "--dx": l.dx, "--dy": l.dy, "--i": i } as CSSProperties}>
                    <svg viewBox="250 250 700 700" width="40" height="40" fill="none" stroke="currentColor" strokeWidth={MARK_STROKE}>
                      <path d={MARK_PARTS[l.part].d} />
                    </svg>
                  </span>
                ))}
                <span className="sy-meet-word sy-meet-name">
                  <span>{t.name}</span>
                </span>
              </span>
            </span>
          </h2>
          <p className="sy-meet-headline" data-sy-rv="">
            <span>
              <span>{t.headline}</span>
            </span>
          </p>
          <p className="sy-meet-body" data-sy-rv="">
            {t.body}
          </p>
        </div>
        <MeetStage />
      </div>
    </section>
  );
}
