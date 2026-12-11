interface CrosshairProps {
  active: boolean;
}

export function Crosshair({ active }: CrosshairProps) {
  if (!active) return null;

  return (
    <div className="museum-crosshair" aria-hidden="true">
      <span className="crosshair-ring" />
      <span className="crosshair-dot" />
    </div>
  );
}
