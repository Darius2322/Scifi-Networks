import type { ComponentType, ReactNode } from 'react';

/**
 * Banner at the top of every inner page: small label, big condensed title, a
 * short intro, and a large faint line icon on the right. Optional children
 * (a status badge, a button) sit under the intro.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  Icon,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  Icon?: ComponentType<{ className?: string }>;
  children?: ReactNode;
}) {
  return (
    <section className="page-banner relative overflow-hidden">
      <div className="container-page relative py-12 sm:py-16">
        <p className="eyebrow animate-fade-up">{eyebrow}</p>
        <h1 className="animate-fade-up mt-3 text-5xl sm:text-6xl font-semibold leading-[1.02] text-ink-950" style={{ animationDelay: '80ms' }}>
          {title}
        </h1>
        {intro && (
          <p className="animate-fade-up mt-4 max-w-xl text-[15px] sm:text-base leading-relaxed text-ink-800" style={{ animationDelay: '160ms' }}>
            {intro}
          </p>
        )}
        {children && (
          <div className="animate-fade-up mt-6" style={{ animationDelay: '240ms' }}>
            {children}
          </div>
        )}
      </div>
      {Icon && (
        <Icon className="pointer-events-none absolute -right-4 top-1/2 hidden h-64 w-64 -translate-y-1/2 text-signal-400/15 sm:block lg:right-16" />
      )}
    </section>
  );
}
