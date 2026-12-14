/* Geometric brand tiles (drawn here, Cystence palette). Each tile is a 100 x 100 SVG. */
export type TileKind = "hex" | "chev" | "dia" | "arch";

function Tile({ kind }: { kind: TileKind }) {
  switch (kind) {
    case "hex":
      return (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <rect width="100" height="100" fill="#e0a600" />
          <path d="M25 0h50l25 50-25 50H25L0 50z" fill="#f5b800" />
          <rect x="30" y="30" width="40" height="40" fill="#e0a600" />
        </svg>
      );
    case "chev":
      return (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <rect width="100" height="100" fill="#004d77" />
          <path d="M50 0 0 50l50 50V72L28 50l22-22zM100 0 50 50l50 50V72L78 50l22-22z" fill="#fff" />
        </svg>
      );
    case "dia":
      return (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <rect width="100" height="100" fill="#002233" />
          <path d="M25 0l25 25-25 25L0 25zM75 0l25 25-25 25-25-25zM25 50l25 25-25 25L0 75zM75 50l25 25-25 25-25-25z" fill="#6aa9cf" />
        </svg>
      );
    case "arch":
      return (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <rect width="100" height="100" fill="#4d8db5" />
          <path d="M0 0a50 50 0 0 0 100 0h-25a25 25 0 0 1-50 0z" fill="#a8cde3" />
          <path d="M0 100a50 50 0 0 1 100 0h-25a25 25 0 0 0-50 0z" fill="#a8cde3" />
        </svg>
      );
  }
}

/* `cells` are [kind, column, row, span?] on the grid the CSS class defines. */
export default function Mosaic({ cells, className }: { cells: [TileKind, number, number, number?][]; className: string }) {
  return (
    <div className={`nv-mosaic ${className}`} aria-hidden="true">
      {cells.map(([k, c, r, n = 1], i) => (
        <span key={i} className="nv-tile" style={{ gridColumn: `${c + 1} / span ${n}`, gridRow: `${r + 1} / span ${n}`, ["--i" as string]: i }}>
          <Tile kind={k} />
        </span>
      ))}
    </div>
  );
}
