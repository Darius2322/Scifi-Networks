import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/marketing/site-header';
import { SiteFooter } from '@/components/marketing/site-footer';
import { PageHero } from '@/components/marketing/page-hero';
import { QuestionIcon, ChatIcon, AlertIcon } from '@/components/marketing/icons';
import { getPublishedFaqs } from '@/lib/data/public';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers to common questions about getting connected, packages, payments, and support at SciFi Networks.',
};

export const revalidate = 300;

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default async function FaqPage() {
  const faqs = await getPublishedFaqs();

  const byCategory = faqs.reduce<Record<string, typeof faqs>>((acc, faq) => {
    (acc[faq.category] ??= []).push(faq);
    return acc;
  }, {});
  const categories = Object.keys(byCategory);

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Support"
          title="Questions, answered"
          intro="Quick answers about getting connected, packages, payments and support."
          Icon={QuestionIcon}
        >
          {categories.length > 1 && (
            <nav aria-label="FAQ categories" className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <a
                  key={c}
                  href={`#${slug(c)}`}
                  className="rounded-full border border-paper-200 bg-paper-100/60 px-4 py-1.5 text-[13px] font-medium text-ink-800 transition-colors hover:border-signal-400 hover:text-ink-950"
                >
                  {c}
                </a>
              ))}
            </nav>
          )}
        </PageHero>

        <div className="container-page section-py max-w-3xl">
          {categories.length === 0 ? (
            <p className="text-ink-700">No FAQs published yet.</p>
          ) : (
            <div className="space-y-12">
              {Object.entries(byCategory).map(([category, items]) => (
                <section key={category} id={slug(category)} className="scroll-mt-28">
                  <h2 className="text-3xl font-semibold text-ink-950">{category}</h2>
                  <div className="mt-5 card divide-y divide-paper-200 px-5">
                    {items.map((faq) => (
                      <details key={faq.id} className="group py-4">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink-950 [&::-webkit-details-marker]:hidden">
                          {faq.question}
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-paper-200 text-ink-700 transition-colors group-open:border-signal-400 group-open:text-signal-600">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="transition-transform duration-200 group-open:rotate-45">
                              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                          </span>
                        </summary>
                        <p className="mt-3 pr-12 text-sm leading-relaxed text-ink-700">{faq.answer}</p>
                      </details>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          <div className="mt-14 card p-6 sm:p-8">
            <h2 className="text-3xl font-semibold text-ink-950">Still need help?</h2>
            <p className="mt-2 text-ink-700">Send us a message, or report a problem and follow it with a ticket number.</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary"><ChatIcon className="h-5 w-5" />Contact us</Link>
              <Link href="/report-issue" className="btn-secondary"><AlertIcon className="h-5 w-5" />Report an issue</Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
