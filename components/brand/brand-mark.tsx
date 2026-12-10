import { useId } from 'react';
import { WORDMARK_H, WORDMARK_STACK } from './wordmark-paths';

/**
 * SciFi Networks brand mark: an "S" signal path wrapped around a network hub.
 *
 * tone="auto"    follows the site theme (bright cyan at night, deep blue by day)
 * tone="onDark"  always the bright version, for dark surfaces (sidebars, footer)
 * tone="onLight" always the deep version, for white surfaces and print
 */
export type BrandTone = 'auto' | 'onDark' | 'onLight';

const STOPS: Record<BrandTone, { a: string; b: string; text: string; accent: string }> = {
  auto: { a: 'rgb(var(--brand-1))', b: 'rgb(var(--brand-2))', text: 'currentColor', accent: 'rgb(var(--brand-accent))' },
  onDark: { a: '#8CF0FF', b: '#16A5D6', text: '#FFFFFF', accent: '#7FDCF7' },
  onLight: { a: '#22B2E0', b: '#0A6E96', text: '#0B1F2B', accent: '#0A6E96' },
};

function MarkBody({ id, tone }: { id: string; tone: BrandTone }) {
  const t = STOPS[tone];
  return (
    <>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={t.a} />
          <stop offset="1" stopColor={t.b} />
        </linearGradient>
        <radialGradient id={`${id}c`} cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.5" stopColor={t.a} />
          <stop offset="1" stopColor={t.b} />
        </radialGradient>
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" x="0" y="0" width="256" height="256">
          <rect width="256" height="256" fill="#fff" />
          <circle cx="128" cy="128" r="40" fill="#000" />
        </mask>
      </defs>
      <path d="M200 60 C122 34 66 106 128 128 C190 150 134 222 56 196" fill="none" stroke={`url(#${id}g)`} strokeWidth="10" strokeLinecap="round" mask={`url(#${id}m)`} />
      <circle cx="128" cy="128" r="36" fill="none" stroke={`url(#${id}g)`} strokeWidth="9" />
      <circle cx="128" cy="128" r="13" fill={`url(#${id}c)`} />
      <circle cx="200" cy="60" r="15" fill={`url(#${id}g)`} />
      <circle cx="56" cy="196" r="15" fill={`url(#${id}g)`} />
      <path d="M92 108 L58 92 M164 148 L198 164" fill="none" stroke={`url(#${id}g)`} strokeWidth="5" strokeLinecap="round" />
      <circle cx="54" cy="90" r="7" fill={`url(#${id}g)`} />
      <circle cx="202" cy="166" r="7" fill={`url(#${id}g)`} />
    </>
  );
}

export function BrandMark({ size = 32, tone = 'auto', className }: { size?: number; tone?: BrandTone; className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" className={className} role="img" aria-label="SciFi Networks">
      <MarkBody id={id} tone={tone} />
    </svg>
  );
}

/** Full logo: mark + outlined wordmark. Text takes the surrounding text colour when tone="auto". */
export function BrandLogo({
  height = 40,
  tone = 'auto',
  variant = 'horizontal',
  className,
}: {
  height?: number;
  tone?: BrandTone;
  variant?: 'horizontal' | 'stacked';
  className?: string;
}) {
  const id = useId().replace(/:/g, '');
  const t = STOPS[tone];

  if (variant === 'stacked') {
    const S = WORDMARK_STACK;
    const vbH = 540;
    return (
      <svg height={height} width={(S.w / vbH) * height} viewBox={`0 0 ${S.w} ${vbH}`} className={className} role="img" aria-label="SciFi Networks. Connect beyond limits.">
        <g transform={`translate(${S.w / 2 - 160},0) scale(1.25)`}>
          <MarkBody id={id} tone={tone} />
        </g>
        <g transform={`translate(${S.w / 2 - S.total / 2},426)`} fill={t.text}>
          <path d={S.scifi} />
          <path d={S.networks} transform={`translate(${S.scifiW + S.gap},0)`} opacity="0.92" />
        </g>
        <path d={S.tagline} transform={`translate(${S.w / 2 - S.tagW / 2},486)`} fill={t.accent} />
      </svg>
    );
  }

  const W = WORDMARK_H;
  const tx = 290;
  const vbW = tx + W.w + 6;
  return (
    <svg height={height} width={(vbW / 256) * height} viewBox={`0 0 ${vbW} 256`} className={className} role="img" aria-label="SciFi Networks">
      <MarkBody id={id} tone={tone} />
      <g transform={`translate(${tx},0)`}>
        <path d={W.scifi} transform="translate(0,138)" fill={t.text} />
        <path d={W.networks} transform="translate(0,196)" fill={t.accent} />
      </g>
    </svg>
  );
}
