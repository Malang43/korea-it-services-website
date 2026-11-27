/** Viewport-anchored decoration, clipped by its own section; excluded from reading order. */
export function OutlineWord({ onRed = false }: { onRed?: boolean }) {
  return <span className={`outline-word-low${onRed ? " outline-word-on-red" : ""}`} aria-hidden="true">KURO</span>;
}
