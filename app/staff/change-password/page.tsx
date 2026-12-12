'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PasswordField } from '@/components/ui/password-field';
import { BrandEmblem3D } from '@/components/brand/brand-emblem-3d';
import { BrandLogo } from '@/components/brand/brand-mark';

export default function ChangePasswordPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);
    const newPassword = formData.get('new_password') as string;
    const confirmPassword = formData.get('confirm_password') as string;

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/staff/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ new_password: newPassword }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? 'Something went wrong.');
        return;
      }
      router.push('/staff/dashboard');
      router.refresh();
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-surface-dark flex items-center justify-center px-5">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center">
          <BrandEmblem3D size={96} />
          <BrandLogo height={28} tone="onDark" className="mt-3" />
        </div>
        <p className="text-center text-sm text-white/60 mt-2">Set a new password to continue</p>

        <form onSubmit={handleSubmit} className="mt-8 rounded-2xl border border-paper-200 bg-paper-100 p-6 space-y-5" noValidate>
          {error && (
            <p role="alert" className="border border-status-bad/30 bg-status-bad/5 p-3 text-sm text-status-bad">
              {error}
            </p>
          )}
          <PasswordField id="new_password" name="new_password" label="New password" autoComplete="new-password" />
          <PasswordField id="confirm_password" name="confirm_password" label="Confirm new password" autoComplete="new-password" />
          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center rounded-xl bg-signal-500 px-5 py-3 text-sm font-medium text-white hover:bg-signal-600 transition-colors disabled:opacity-60"
          >
            {submitting ? 'Saving…' : 'Set password and continue'}
          </button>
        </form>
      </div>
    </div>
  );
}
