import type { Metadata } from 'next';
import Link from 'next/link';
import { AgentLoginForm } from '@/components/track/agent-login-form';
import { BrandLogo } from '@/components/brand/brand-mark';

export const metadata: Metadata = {
  title: 'Agent Login',
  robots: { index: false, follow: false },
};

export default function AgentLoginPage() {
  return (
    <div className="min-h-screen bg-paper-50 flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center text-ink-950">
          <BrandLogo variant="stacked" height={150} />
        </div>
        <p className="mt-6 text-center text-xs font-semibold uppercase tracking-[0.3em] text-signal-600">Agent sign in</p>

        <div className="mt-5 card p-6">
          <AgentLoginForm />
        </div>

        <p className="mt-6 text-center text-sm text-ink-700">
          Not an agent?{' '}
          <Link href="/track" className="font-medium text-signal-600 hover:text-ink-950">
            Track a request instead
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
