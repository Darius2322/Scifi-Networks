import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { SiteHeader } from '@/components/marketing/site-header';
import { SiteFooter } from '@/components/marketing/site-footer';
import { PageHero } from '@/components/marketing/page-hero';
import { AlertIcon, CheckIcon, TrackIcon } from '@/components/marketing/icons';
import { getActiveSites } from '@/lib/data/public';
import { PublicReportIssueForm } from '@/components/marketing/public-report-issue-form';

export const metadata: Metadata = {
  title: 'Report an Issue',
  description: 'Report a network problem to SciFi Networks and get a ticket number instantly. No account or phone number required.',
};

const TIPS = [
  'Say which location you are in, so the right team picks it up.',
  'Describe what you see: no connection, slow speeds, or dropping out.',
  'Mention when it started and whether other devices are affected.',
];

export default async function ReportIssuePage() {
  const sites = await getActiveSites();

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Support"
          title="Report an issue"
          intro="Spotted a problem with the network? Let us know. You will get a ticket number to track it, and you do not need an account or phone number to report it."
          Icon={AlertIcon}
        />

        <div className="container-page section-py grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Suspense fallback={null}>
            <PublicReportIssueForm sites={sites} />
          </Suspense>

          <aside className="space-y-5 lg:sticky lg:top-28">
            <div className="card p-6 sm:p-7">
              <p className="eyebrow">Helps us fix it faster</p>
              <ul className="mt-5 space-y-4">
                {TIPS.map((t) => (
                  <li key={t} className="flex gap-3 text-sm leading-relaxed text-ink-800">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-signal-400/50 bg-signal-500/10 text-signal-600">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card flex items-start gap-4 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-signal-400/50 bg-signal-500/10 text-signal-600">
                <TrackIcon className="h-6 w-6" />
              </span>
              <p className="text-sm leading-relaxed text-ink-800">
                Already reported something? <Link href="/track" className="font-medium text-signal-600 hover:text-ink-950">Track it with your ticket number</Link>, or
                check the <Link href="/status" className="font-medium text-signal-600 hover:text-ink-950">network status page</Link> for known problems.
              </p>
            </div>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
