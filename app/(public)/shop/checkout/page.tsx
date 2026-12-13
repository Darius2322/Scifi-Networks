import type { Metadata } from 'next';
import { SiteHeader } from '@/components/marketing/site-header';
import { SiteFooter } from '@/components/marketing/site-footer';
import { getActiveSites } from '@/lib/data/public';
import { CheckoutForm } from '@/components/shop/checkout-form';
import { PageHero } from '@/components/marketing/page-hero';
import { CartIcon } from '@/components/marketing/icons';

export const metadata: Metadata = {
  title: 'Checkout',
};

export default async function ShopCheckoutPage() {
  const sites = await getActiveSites();

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero eyebrow="Checkout" title="Checkout" intro="You will get an M-Pesa prompt on your phone to complete payment." Icon={CartIcon} />
        <div className="container-page section-py max-w-xl">
          <CheckoutForm sites={sites} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
