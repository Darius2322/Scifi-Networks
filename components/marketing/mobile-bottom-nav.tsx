'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ITEMS = [
  {
    href: '/',
    label: 'Home',
    icon: (active: boolean) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1v-8z" stroke="currentColor" strokeWidth={active ? 2 : 1.6} strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    href: '/get-connected',
    label: 'Connect',
    icon: (active: boolean) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 8a6 6 0 0112 0M9 11a3 3 0 016 0" stroke="currentColor" strokeWidth={active ? 2 : 1.6} strokeLinecap="round" />
        <circle cx="12" cy="17" r="1.4" fill="currentColor" />
      </svg>
    ),
  },
  {
    href: '/track',
    label: 'Track',
    icon: (active: boolean) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth={active ? 2 : 1.6} />
        <path d="M12 8v4l3 2" stroke="currentColor" strokeWidth={active ? 2 : 1.6} strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: '/contact',
    label: 'Support',
    icon: (active: boolean) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 6h16v10H8l-4 4V6z" stroke="currentColor" strokeWidth={active ? 2 : 1.6} strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="sm:hidden fixed inset-x-4 z-30 flex items-center justify-between rounded-full border border-paper-200/70 bg-paper-100/55 p-1.5 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_12px_32px_rgba(0,0,0,0.5)]"
      style={{ bottom: 'calc(env(safe-area-inset-bottom) + 12px)' }}
    >
      {ITEMS.map((item) => {
        const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={
              'flex flex-1 flex-col items-center gap-0.5 rounded-full py-2 text-[11px] font-medium transition-colors ' +
              (active ? 'bg-signal-500/20 text-signal-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]' : 'text-ink-700')
            }
          >
            {item.icon(active)}
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
