import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { SiteHeader } from '@/components/marketing/site-header';
import { SiteFooter } from '@/components/marketing/site-footer';
import { PageHero } from '@/components/marketing/page-hero';
import { WifiIcon, ToolsIcon, TrackIcon, CheckIcon } from '@/components/marketing/icons';
import { getActiveSites, getActivePackages } from '@/lib/data/public';
import { GetConnectedForm } from '@/components/marketing/get-connected-form';

export const metadata: Metadata = {
  title: 'Get Connected',
  description: 'Request Internet installation from SciFi Networks. Get a ticket number instantly and track your request online.',
};

const NEXT_STEPS = [
  { Icon: CheckIcon, title: 'You get a ticket number', body: 'It appears the moment you submit, so you never wonder if it went through.' },
  { Icon: TrackIcon, title: 'Follow it online', body: 'Use the ticket number on the Track page to see your request move from review to approval.' },
  { Icon: ToolsIcon, title: 'We install', body: 'A technician from your local site arrives and gets you online.' },
];

export default async function GetConnectedPage() {
  const [sites, packages] = await Promise.all([getActiveSites(), getActivePackages()]);

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Get started"
          title="Get connected"
          intro="Tell us where you are and what you need. We will generate a ticket number you can use to track your installation from request to activation."
          Icon={WifiIcon}
        />

        <div className="container-page section-py grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Suspense fallback={null}>
            <GetConnectedForm sites={sites} packages={packages} />
          </Suspense>

          <aside className="card p-6 sm:p-7 lg:sticky lg:top-28">
            <p className="eyebrow">What happens next</p>
            <ol className="mt-5 space-y-5">
              {NEXT_STEPS.map(({ Icon, title, body }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-signal-400/50 bg-signal-500/10 text-signal-600">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-semibold text-ink-950">{title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-ink-700">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-paper-200 pt-5 text-sm text-ink-700">
              Not sure which package to pick? <Link href="/packages" className="font-medium text-signal-600 hover:text-ink-950">Compare them first</Link>.
            </p>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
