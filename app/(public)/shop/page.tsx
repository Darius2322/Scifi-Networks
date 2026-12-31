import type { Metadata } from 'next';
import Image from 'next/image';
import { SiteHeader } from '@/components/marketing/site-header';
import { SiteFooter } from '@/components/marketing/site-footer';
import { getActiveProducts } from '@/lib/data/public';
import { AddToCartButton } from '@/components/shop/add-to-cart-button';
import { PageHero } from '@/components/marketing/page-hero';
import { Reveal } from '@/components/ui/reveal';
import { CartIcon, RouterIcon } from '@/components/marketing/icons';

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Routers, cables, and other internet equipment from SciFi Networks — pay online with M-Pesa.',
};

export const revalidate = 60;

export default async function ShopPage() {
  const products: any[] = await getActiveProducts();

  const byCategory = products.reduce<Record<string, typeof products>>((acc, p) => {
    (acc[p.category] ??= []).push(p);
    return acc;
  }, {});

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Shop"
          title="Internet equipment"
          intro="Routers, cables and other equipment. Pay securely with M-Pesa and we will get it to you."
          Icon={CartIcon}
        />

        <div className="container-page section-py">
          {products.length === 0 ? (
            <div className="card p-10 text-center max-w-md mx-auto">
              <p className="text-ink-700">No products are available right now. Check back soon.</p>
            </div>
          ) : (
            <div className="space-y-14">
              {Object.keys(byCategory).length > 1 && (
                <nav
                  aria-label="Shop categories"
                  className="sticky top-[68px] sm:top-[76px] z-30 -mx-5 flex gap-2 overflow-x-auto border-b border-paper-200/60 bg-paper-50/85 px-5 py-3 backdrop-blur-md sm:mx-0 sm:rounded-xl sm:border"
                >
                  {Object.keys(byCategory).map((c) => (
                    <a
                      key={c}
                      href={`#cat-${c.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                      className="shrink-0 rounded-full border border-paper-200 bg-paper-100/60 px-4 py-1.5 text-[13px] font-medium capitalize text-ink-800 transition-colors hover:border-signal-400 hover:text-ink-950"
                    >
                      {c}
                    </a>
                  ))}
                </nav>
              )}
              {Object.entries(byCategory).map(([category, items]) => (
                <div key={category} id={`cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="scroll-mt-40">
                  <h2 className="text-3xl font-semibold text-ink-950 capitalize">{category}</h2>
                  <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {items.map((product, i) => (
                      <Reveal key={product.id} delay={(i % 3) * 80} className="h-full">
                        <div className="card card-hover group flex h-full flex-col p-5">
                          <div className="relative aspect-square overflow-hidden rounded-xl border border-paper-200 bg-paper-50">
                            {product.image_url ? (
                              <Image
                                src={product.image_url}
                                alt={product.name}
                                fill
                                sizes="(min-width: 1024px) 30vw, 90vw"
                                className={`object-cover transition-transform duration-500 group-hover:scale-105 ${product.stock_qty <= 0 ? 'opacity-50' : ''}`}
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center bg-gradient-to-br from-signal-500/10 to-transparent text-signal-400/50">
                                <RouterIcon className="h-20 w-20" />
                              </div>
                            )}
                            {product.stock_qty <= 0 && (
                              <span className="badge absolute left-3 top-3 bg-paper-50/90 text-ink-800">Sold out</span>
                            )}
                          </div>
                          <p className="mt-4 text-lg font-semibold text-ink-950">{product.name}</p>
                          {product.description && (
                            <p className="mt-1 text-sm text-ink-700 leading-relaxed line-clamp-2">{product.description}</p>
                          )}
                          <div className="mt-auto pt-4">
                            <p className="font-display text-2xl font-semibold text-ink-950">
                              KES {Number(product.price_kes).toLocaleString()}
                            </p>
                            {product.stock_qty > 0 && product.stock_qty <= 5 && (
                              <p className="mt-1 text-xs text-status-warn">Only {product.stock_qty} left</p>
                            )}
                            <AddToCartButton product={product} />
                          </div>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
