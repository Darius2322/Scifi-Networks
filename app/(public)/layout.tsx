import { MobileBottomNav } from '@/components/marketing/mobile-bottom-nav';
import { InstallPrompt } from '@/components/ui/install-prompt';

// CartProvider now lives in the root layout, so the header's cart badge also
// works on pages outside this group (404 page, /track).
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* Spacer so the fixed bottom nav never covers the last bit of page
          content on mobile — matches the nav's own height. */}
      <div className="h-24 sm:hidden" aria-hidden="true" />
      <InstallPrompt />
      <MobileBottomNav />
    </>
  );
}
