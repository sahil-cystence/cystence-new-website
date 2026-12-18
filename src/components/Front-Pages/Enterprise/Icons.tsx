import type { SVGProps } from "react";

/* Line icons drawn for the NOVA page (24px grid, currentColor stroke). */
const P: Record<string, string> = {
  doc: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",
  check: "M5 12.5l4.2 4.2L19 7",
  arrow: "M5 12h13M13 6l6 6-6 6",
  chev: "M7 6l6 6-6 6M13 6l6 6-6 6",
  ledger: "M5 4h14v16H5zM9 4v16M12 8h4M12 12h4M12 16h4",
  coins: "M12 7c4 0 7-1.1 7-2.5S16 2 12 2 5 3.1 5 4.5 8 7 12 7zM5 4.5v5C5 10.9 8 12 12 12s7-1.1 7-2.5v-5M5 9.5v5c0 1.4 3 2.5 7 2.5s7-1.1 7-2.5v-5M5 14.5v5C5 20.9 8 22 12 22s7-1.1 7-2.5v-5",
  pie: "M12 3v9h9A9 9 0 1 1 12 3zM15 3.5A9 9 0 0 1 20.5 9H15z",
  chart: "M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6",
  cart: "M3 4h2l2.4 11h10.2L20 7H6.2M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM17 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  box: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
  shelf: "M4 3v18M20 3v18M4 9h16M4 15h16M7 6h4M13 12h4M7 18h5",
  route: "M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 15V9a4 4 0 0 1 4-4h6M18 9v6a4 4 0 0 1-4 4H8",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1",
  badge: "M12 3l2.6 1.9 3.2-.1 1 3 2.6 1.9-1 3 1 3-2.6 1.9-1 3-3.2-.1L12 21l-2.6-1.9-3.2.1-1-3L2.6 14.3l1-3-1-3 2.6-1.9 1-3 3.2.1zM8.5 12l2.5 2.5 4.5-5",
  wrench: "M14.5 6.5a4 4 0 0 0 5 5L12 19l-3 1-1-1 1-3 7.5-7.5a4 4 0 0 1-2-2zM3 21l4-4",
  people: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.8c2 .7 3.3 2.5 3.5 5.2",
  person: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c.6-4.2 3.8-7 8-7s7.4 2.8 8 7",
  team: "M7 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0zM3 20c.4-3.6 3.2-6 7-6s6.6 2.4 7 6M16 6.5a2.6 2.6 0 0 1 0 5M18.5 14.6c1.6.8 2.6 2.6 2.9 5.4",
  lock: "M6 11h12v10H6zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11M12 15v2.5",
  flow: "M4 5h6v5H4zM14 14h6v5h-6zM7 10v4a2 2 0 0 0 2 2h5M17 14v-4a2 2 0 0 0-2-2h-5",
  eye: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  building: "M4 21V5l8-3v19M12 8h8v13M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2M2 21h20",
  plug: "M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4",
  bank: "M3 9l9-5 9 5M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 21h18M3 18h18",
  receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3",
  pos: "M5 3h14v8H5zM8 7h8M4 11h16l-1 10H5zM9 15h6",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z",
  swap: "M4 8h14l-4-4M20 16H6l4 4",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  folder: "M3 6h6l2 2h10v11H3z",
  sheet: "M4 4h16v16H4zM4 9h16M4 14h16M10 4v16",
  chat: "M4 5h16v11H9l-5 4z",
  apps: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  warn: "M12 4l9 16H3zM12 10v4M12 17.2v.3",
  dots: "M6 12h.01M12 12h.01M18 12h.01",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5",
};

export type IconName = keyof typeof P;

export default function Icon({ name, size = 24, ...rest }: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" data-icon={name} {...rest}>
      <path d={P[name]} />
    </svg>
  );
}

/* NOVA wordmark: a four-point star + letters, drawn for this page. */
export function NovaMark({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#002233" />
      <path d="M12 4.5c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z" fill="#f5b800" />
    </svg>
  );
}
