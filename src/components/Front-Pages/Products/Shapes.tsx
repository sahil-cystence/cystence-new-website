/* The four Cystence brand shapes (arch, leaf, rounded square, circle) as a 2x2 mosaic. */
export default function Shapes({ className = "" }: { className?: string }) {
  return (
    <span className={`pp-shapes ${className}`} aria-hidden="true">
      <i className="pp-sh pp-sh-arch" />
      <i className="pp-sh pp-sh-leaf" />
      <i className="pp-sh pp-sh-sq" />
      <i className="pp-sh pp-sh-dot" />
    </span>
  );
}
