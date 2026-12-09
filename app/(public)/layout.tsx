import { MobileBottomNav } from '@/components/marketing/mobile-bottom-nav';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <div className="h-24 sm:hidden" aria-hidden="true" />
      <MobileBottomNav />
    </>
  );
}
