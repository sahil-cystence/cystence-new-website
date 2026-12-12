type Props = { label: string };

/** Floating assistant button, bottom right (same look as the original widget). */
export default function AskButton({ label }: Props) {
  return (
    <button type="button" className="cy-ask cy-ui" aria-label={label}>
      <span className="cy-ask__icon" aria-hidden="true" />
      <span className="cy-ask__label">{label}</span>
    </button>
  );
}
