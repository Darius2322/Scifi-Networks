import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { SiteHeader } from '@/components/marketing/site-header';
import { SiteFooter } from '@/components/marketing/site-footer';
import { PageHero } from '@/components/marketing/page-hero';
import { TrackLoginForm } from '@/components/track/track-login-form';
import { TrackIcon, CheckIcon, AlertIcon } from '@/components/marketing/icons';
import { getTrackSession } from '@/lib/auth/track-session';

export const metadata: Metadata = {
  title: 'Track My Request',
  description: 'Enter your ticket number and phone or email to track your SciFi Networks installation request.',
};

const HELP = [
  'Your ticket number was shown when you submitted your request.',
  'Use the same phone number or email you registered with.',
  'Once you are in, you can follow your status and report an issue.',
];

export default async function TrackEntryPage() {
  const session = await getTrackSession();
  if (session) redirect('/track/dashboard');

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Track request"
          title="Track your connection"
          intro="Enter your ticket number along with the phone number or email you registered."
          Icon={TrackIcon}
        />

        <div className="container-page section-py grid items-start gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="card p-6 sm:p-8">
            <TrackLoginForm />
            <p className="mt-6 border-t border-paper-200 pt-5 text-sm text-ink-700">
              Registered as an agent?{' '}
              <Link href="/track/agent" className="font-medium text-signal-600 hover:text-ink-950">
                Sign in here
              </Link>
              .
            </p>
          </div>

          <aside className="space-y-5">
            <div className="card p-6 sm:p-7">
              <p className="eyebrow">Before you start</p>
              <ul className="mt-5 space-y-4">
                {HELP.map((t) => (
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
                <AlertIcon className="h-6 w-6" />
              </span>
              <p className="text-sm leading-relaxed text-ink-800">
                Lost your ticket number? <Link href="/contact" className="font-medium text-signal-600 hover:text-ink-950">Contact us</Link> and
                we will help you find it. Have a new problem? <Link href="/report-issue" className="font-medium text-signal-600 hover:text-ink-950">Report an issue</Link>.
              </p>
            </div>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
