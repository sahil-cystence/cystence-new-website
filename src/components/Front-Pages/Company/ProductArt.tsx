import type { CSSProperties } from "react";
import { Glyph, Mark } from "../Finards-Lite/product/icons";

/* Small CSS/SVG art per product card on the About page (no images). */
export default function ProductArt({ kind }: { kind: string }) {
  if (kind === "finards")
    return (
      <div className="co-art co-art-fin" aria-hidden="true">
        <span className="co-art-ring" />
        <span className="co-art-ring co-art-ring2" />
        <span className="co-art-mark">
          <Mark size={34} color="currentColor" />
        </span>
      </div>
    );
  if (kind === "nova")
    return (
      <div className="co-art co-art-nova" aria-hidden="true">
        {["people", "chart", "box", "card", "doc", "shield"].map((g, i) => (
          <span key={g} className={`co-art-tile${i === 0 ? " on" : ""}`} style={{ "--i": i } as CSSProperties}>
            <Glyph name={g} size={16} color="currentColor" />
          </span>
        ))}
      </div>
    );
  if (kind === "iot")
    return (
      <div className="co-art co-art-iot" aria-hidden="true">
        <span className="co-art-wave" />
        <span className="co-art-wave co-art-wave2" />
        <svg className="co-art-lock" viewBox="0 0 64 72" width="46" height="52" fill="none">
          <path className="co-art-shackle" d="M18 32V22a14 14 0 0 1 28 0v10" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <rect x="8" y="30" width="48" height="38" rx="10" fill="currentColor" />
          <circle cx="32" cy="46" r="5" className="co-art-hole" />
          <rect x="30" y="48" width="4" height="10" rx="2" className="co-art-hole" />
        </svg>
      </div>
    );
  return (
    <div className="co-art co-art-hotel" aria-hidden="true">
      <svg viewBox="0 0 96 72" width="88" height="66" fill="none">
        <rect x="14" y="6" width="68" height="66" rx="6" stroke="currentColor" strokeWidth="2" />
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect key={`${r}${c}`} className="co-art-win" x={24 + c * 18} y={15 + r * 14} width="12" height="8" rx="2" fill="currentColor" style={{ "--w": `${(r * 3 + c) * 0.41}s` } as CSSProperties} />
          )),
        )}
        <rect x="40" y="56" width="16" height="16" rx="3" fill="currentColor" />
      </svg>
    </div>
  );
}
