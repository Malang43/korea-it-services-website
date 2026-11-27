export function BlueprintCorners() {
  return <>{["tl", "tr", "bl", "br"].map((corner) => <span key={corner} className={`corner ${corner}`} aria-hidden="true" />)}</>;
}
