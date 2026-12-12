import type { CSSProperties } from "react";

/* Cystence mark (arcs + Y), drawn as strokes so it can take any colour. */
export function Mark({ color = "currentColor", size = 34, style }: { color?: string; size?: number; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="250 250 700 700" fill="none" stroke={color} strokeWidth={112} style={style} aria-hidden="true">
      <path d="M758.8 367.8 A262 262 0 1 0 543.4 840.6" />
      <path d="M709.6 836.2 A262 262 0 0 0 867.7 675.3" />
      <path d="M505 470 L632 640 L632 908" />
      <path d="M632 640 L872 352" />
    </svg>
  );
}

/* Small line glyphs (24px grid) used on tiles and pills. */
const GLYPHS: Record<string, string> = {
  receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2z M9 8h6 M9 12h6",
  store: "M4 9l2-5h12l2 5 M4 9h16v11H4z M9 20v-6h6v6",
  doc: "M7 3h7l4 4v14H7z M14 3v4h4 M10 12h5 M10 16h5",
  bank: "M3 9l9-5 9 5 M5 10v8 M10 10v8 M14 10v8 M19 10v8 M3 20h18",
  people: "M9 11a3 3 0 1 0 0-6a3 3 0 1 0 0 6z M3 20c0-3 3-5 6-5s6 2 6 5 M16 5a3 3 0 0 1 0 6 M21 20c0-2.5-1.5-4-3.5-4.7",
  box: "M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M8.5 12l2.5 2.5 4.5-5",
  sheet: "M4 4h16v16H4z M4 10h16 M4 15h16 M10 4v16",
  barcode: "M4 5v14 M7 5v14 M10 5v14 M14 5v14 M16 5v14 M20 5v14",
  printer: "M7 9V3h10v6 M5 9h14v8h-3 M8 17H5 M8 14h8v7H8z",
  mail: "M3 6h18v12H3z M3 7l9 6 9-6",
  chat: "M4 5h16v11H9l-5 4z",
  code: "M9 8l-4 4 4 4 M15 8l4 4-4 4",
  upload: "M12 15V4 M8 8l4-4 4 4 M4 15v5h16v-5",
  cloud: "M7 18a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8.5a4.5 4.5 0 0 1 .5 9.5z",
  card: "M3 6h18v12H3z M3 10h18 M7 15h4",
  truck: "M3 7h11v9H3z M14 10h4l3 3v3h-7 M5 18.5a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M15 18.5a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
  chart: "M4 20V10 M10 20V4 M16 20v-7 M3 20h18",
  chip: "M7 7h10v10H7z M10 3v4 M14 3v4 M10 17v4 M14 17v4 M3 10h4 M3 14h4 M17 10h4 M17 14h4",
};

export function Glyph({ name, color = "#002233", size }: { name: string; color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={GLYPHS[name] ?? GLYPHS.doc} />
    </svg>
  );
}

/* CSS custom properties in inline styles. */
export const v = (o: Record<string, string | number>) => o as CSSProperties;
