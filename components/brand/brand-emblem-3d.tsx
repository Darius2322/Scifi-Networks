/**
 * The brand mark as a slowly turning 3D emblem: the flat mark is stacked in
 * thin layers to give it real thickness, with a glow behind it. Built from
 * one static SVG file (/brand/mark-cyan-dark.svg), so it costs almost nothing.
 * Designed for dark surfaces (login screens, footer, sidebars).
 */
const LAYERS = 9;

export function BrandEmblem3D({ size = 120, className = '' }: { size?: number; className?: string }) {
  return (
    <div className={`emblem3d ${className}`.trim()} style={{ width: size, height: size }} aria-hidden="true">
      <span className="emblem3d-glow" />
      <div className="emblem3d-stack">
        {Array.from({ length: LAYERS }, (_, i) => {
          const depth = LAYERS - 1 - i; // 0 = front
          return (
            <span
              key={i}
              className="emblem3d-layer"
              style={{
                transform: `translateZ(${-depth * (size / 60)}px)`,
                filter: depth === 0 ? undefined : `brightness(${0.62 - depth * 0.05})`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
