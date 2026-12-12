import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SiteHeader } from '@/components/marketing/site-header';
import { SiteFooter } from '@/components/marketing/site-footer';
import { PageHero } from '@/components/marketing/page-hero';
import { Reveal } from '@/components/ui/reveal';
import { PinIcon, HeadsetIcon, PulseIcon, UsersIcon, ArrowRightIcon } from '@/components/marketing/icons';
import { getActiveSites } from '@/lib/data/public';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'SciFi Networks provides reliable Internet connectivity built around real local support, not just infrastructure.',
};

const VALUES = [
  {
    Icon: PinIcon,
    title: 'Local sites',
    body: 'Each site has its own manager, technicians and inventory, so decisions get made locally and fast.',
  },
  {
    Icon: HeadsetIcon,
    title: 'Real people',
    body: 'When you report a problem you reach the people who can fix it, and you get a ticket number you can track.',
  },
  {
    Icon: PulseIcon,
    title: 'Honest reliability',
    body: 'We do not promise perfect uptime. Our status page shows real conditions at every site.',
  },
];

export default async function AboutPage() {
  const sites = await getActiveSites();

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="About us"
          title="Built around real support"
          intro="A connection is only as good as the support behind it. That idea is the whole company."
          Icon={UsersIcon}
        />

        <div className="container-page section-py grid gap-10 lg:grid-cols-[1.45fr_1fr] items-start">
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-paper-200 bg-paper-200">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
                alt="Technician installing home internet connectivity equipment"
                fill
                sizes="(min-width: 1024px) 60vw, 90vw"
                className="object-cover"
              />
            </div>

            <div className="mt-8 space-y-5 text-ink-800 leading-relaxed">
              <p>
                SciFi Networks started with a simple frustration: too many Internet providers treat installation as
                the finish line, then disappear the moment something goes wrong. We built this company around the
                opposite idea.
              </p>
              <p>
                We run our own local sites rather than reselling someone else&apos;s network, which means when you
                report a problem, you are talking to the people who can actually fix it, not a call center reading
                from a script.
              </p>
              <p>
                In each area we work with local agents who help look after equipment and flag problems early, often
                before they would otherwise be reported. It is a small program with an outsized impact on how quickly
                we catch issues.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:sticky lg:top-28">
            <div className="card p-6 sm:p-7">
              <p className="eyebrow">Where we operate</p>
              {sites.length > 0 ? (
                <>
                  <ul className="mt-4 divide-y divide-paper-200 rounded-xl border border-paper-200">
                    {sites.map((s) => (
                      <li key={s.id} className="flex items-center justify-between px-4 py-3 text-sm">
                        <span className="font-medium text-ink-950">{s.name}</span>
                        <span className="flex items-center gap-2 text-ink-700">
                          <span
                            className={`h-2 w-2 rounded-full ${s.network_status === 'operational' ? 'bg-status-good' : 'bg-status-warn'}`}
                            aria-hidden="true"
                          />
                          {s.network_status === 'operational' ? 'Operational' : 'Service notice'}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm text-ink-700 leading-relaxed">More locations are planned as demand grows.</p>
                </>
              ) : (
                <p className="mt-4 text-sm text-ink-700">Service locations will appear here soon.</p>
              )}
              <Link href="/status" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-signal-600 hover:text-ink-950">
                Open the status page <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>

        <section className="border-y border-paper-200/60 bg-paper-100/40">
          <div className="container-page section-py">
            <Reveal>
              <p className="eyebrow">How we work</p>
              <h2 className="mt-3 text-4xl sm:text-5xl font-semibold text-ink-950">Three promises we can keep</h2>
            </Reveal>
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {VALUES.map(({ Icon, title, body }, i) => (
                <li key={title}>
                  <Reveal delay={i * 90} className="h-full">
                    <div className="card card-hover h-full p-6 sm:p-7">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-signal-400/50 bg-signal-500/10 text-signal-600">
                        <Icon className="h-7 w-7" />
                      </span>
                      <h3 className="mt-5 text-2xl font-semibold text-ink-950">{title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-800">{body}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="container-page section-py">
          <Reveal className="card flex flex-col gap-6 p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow">Get started</p>
              <h2 className="mt-3 text-4xl font-semibold text-ink-950">Ready to get connected?</h2>
              <p className="mt-3 text-ink-700">Tell us where you are and what you need. You get a ticket number right away.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/get-connected" className="btn-primary">Get Connected</Link>
              <Link href="/contact" className="btn-secondary">Contact us</Link>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
