'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/lib/cart-context';

type Item = { href: string; label: string; icon: (active: boolean) => JSX.Element; center?: boolean };

const sw = (active: boolean) => (active ? 2 : 1.6);

const ITEMS: Item[] = [
  {
    href: '/',
    label: 'Home',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1v-8z" stroke="currentColor" strokeWidth={sw(a)} strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    href: '/shop',
    label: 'Shop',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 8h14l-1 11a1 1 0 01-1 1H7a1 1 0 01-1-1L5 8z" stroke="currentColor" strokeWidth={sw(a)} strokeLinejoin="round" />
        <path d="M9 8V6a3 3 0 016 0v2" stroke="currentColor" strokeWidth={sw(a)} strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: '/get-connected',
    label: 'Connect',
    center: true,
    icon: () => (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 9.5a10 10 0 0114 0M8 13a5.5 5.5 0 018 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="17" r="1.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    href: '/track',
    label: 'Track',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth={sw(a)} />
        <path d="M12 8v4l3 2" stroke="currentColor" strokeWidth={sw(a)} strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: '/contact',
    label: 'Support',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 6h16v10H8l-4 4V6z" stroke="currentColor" strokeWidth={sw(a)} strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <nav
      aria-label="Primary"
      className="app-tabbar sm:hidden fixed inset-x-3 z-30 flex items-end justify-between rounded-[28px] border border-paper-200/70 bg-paper-100/60 px-1.5 pb-1.5 pt-1.5 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_12px_32px_rgba(0,0,0,0.45)]"
      style={{ bottom: 'calc(env(safe-area-inset-bottom) + 10px)' }}
    >
      {ITEMS.map((item) => {
        const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
        if (item.center) {
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className="flex flex-1 flex-col items-center gap-0.5 text-[11px] font-semibold text-signal-600"
            >
              <span className="-mt-7 flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-gradient-to-b from-signal-400 to-signal-500 text-white shadow-[0_8px_22px_rgba(14,126,170,0.55)] transition-transform active:scale-95">
                {item.icon(true)}
              </span>
              {item.label}
            </Link>
          );
        }
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={
              'relative flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-2 text-[11px] font-medium transition-colors active:scale-95 ' +
              (active ? 'bg-signal-500/20 text-signal-600' : 'text-ink-700')
            }
          >
            {item.icon(active)}
            {item.label}
            {item.href === '/shop' && count > 0 && (
              <span className="absolute right-3 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-signal-500 px-1 text-[10px] font-semibold text-white">
                {count}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
