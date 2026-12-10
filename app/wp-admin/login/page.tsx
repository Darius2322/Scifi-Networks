import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AdminLoginForm } from '@/components/admin/admin-login-form';
import { BrandEmblem3D } from '@/components/brand/brand-emblem-3d';
import { BrandLogo } from '@/components/brand/brand-mark';

export const metadata: Metadata = {
  title: 'Admin Login',
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-surface-dark flex items-center justify-center px-5">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center">
          <BrandEmblem3D size={104} />
          <BrandLogo height={30} tone="onDark" className="mt-3" />
        </div>
        <p className="text-center text-sm text-paper-200/60 mt-1">Owner / Administrator Access</p>

        <div className="mt-8 rounded-2xl border border-paper-200 bg-paper-100 p-6">
          <Suspense fallback={null}>
            <AdminLoginForm />
          </Suspense>
        </div>

        <p className="mt-6 text-center text-xs text-paper-200/40">
          This area is protected by authentication and role checks, independent of this URL.
        </p>
      </div>
    </div>
  );
}
