import type { Metadata } from 'next';
import { SiteHeader } from '@/components/marketing/site-header';
import { SiteFooter } from '@/components/marketing/site-footer';
import { CartView } from '@/components/shop/cart-view';
import { PageHero } from '@/components/marketing/page-hero';
import { CartIcon } from '@/components/marketing/icons';

export const metadata: Metadata = {
  title: 'Your Cart',
};

export default function CartPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero eyebrow="Shop" title="Your cart" intro="Review your items, then check out with M-Pesa." Icon={CartIcon} />
        <div className="container-page section-py max-w-2xl">
          <CartView />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
