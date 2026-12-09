import Link from 'next/link';
import type { ComponentType } from 'react';

type Tile = {
  href: string;
  label: string;
  Icon: ComponentType<{ className?: string }>;
  tint: string; // css gradient
};

const HEX = 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)';

function Hex({ tile }: { tile: Tile }) {
  const { href, label, Icon, tint } = tile;
  return (
    <Link
      href={href}
      aria-label={label}
      className="group relative block bg-signal-400/70 transition-colors hover:bg-signal-400 focus-visible:outline-none"
      style={{
        clipPath: HEX,
        width: 'var(--hex-w)',
        height: 'calc(var(--hex-w) * 1.1547)',
      }}
    >
      <span
        className="absolute flex flex-col items-center justify-center text-center"
        style={{ inset: 2, clipPath: HEX, background: tint }}
      >
        <Icon className="absolute left-1/2 top-[16%] h-[34%] w-[34%] -translate-x-1/2 text-white/[0.14] transition-colors group-hover:text-white/25" />
        <span className="relative mt-[18%] font-display text-[clamp(15px,2.1vw,22px)] font-semibold uppercase tracking-[0.06em] leading-tight text-white px-3">
          {label}
        </span>
        <span className="relative mt-3 rounded-[2px] border border-white/70 px-3 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-colors group-hover:bg-white group-hover:text-surface-dark">
          Learn more
        </span>
      </span>
    </Link>
  );
}

export function HexTiles({ tiles }: { tiles: Tile[] }) {
  const top = tiles.slice(0, 3);
  const bottom = tiles.slice(3, 5);

  return (
    <>
      {/* Phones: simple outlined list, hexagons get too small to read. */}
      <ul className="sm:hidden grid gap-3">
        {tiles.map(({ href, label, Icon }) => (
          <li key={href}>
            <Link
              href={href}
              className="card card-hover flex items-center gap-4 px-5 py-4"
            >
              <Icon className="h-9 w-9 shrink-0 text-signal-600" />
              <span className="font-display text-xl font-semibold uppercase tracking-[0.05em] text-ink-950">{label}</span>
              <span className="ml-auto text-signal-600" aria-hidden="true">›</span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Tablet and up: honeycomb, three over two. */}
      <div
        className="hidden sm:flex flex-col items-center"
        style={{ ['--hex-w' as string]: 'clamp(176px, 27vw, 260px)' }}
      >
        <div className="flex justify-center gap-2.5">
          {top.map((t) => (
            <Hex key={t.href} tile={t} />
          ))}
        </div>
        <div
          className="flex justify-center gap-2.5"
          style={{ marginTop: 'calc(var(--hex-w) * 1.1547 * -0.25 + 8px)' }}
        >
          {bottom.map((t) => (
            <Hex key={t.href} tile={t} />
          ))}
        </div>
      </div>
    </>
  );
}
