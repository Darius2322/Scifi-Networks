import Link from 'next/link';
import { SiteHeader } from '@/components/marketing/site-header';
import { SiteFooter } from '@/components/marketing/site-footer';
import { StatusStrip } from '@/components/marketing/status-strip';
import { ReviewsSection } from '@/components/marketing/reviews-section';
import { HeroBackdrop } from '@/components/marketing/hero-backdrop';
import { HeroPhoto } from '@/components/marketing/hero-photo';
import { Reveal } from '@/components/ui/reveal';
import { HexTiles } from '@/components/marketing/hex-tiles';
import {
  WifiIcon,
  PackageIcon,
  HotspotIcon,
  CartIcon,
  TrackIcon,
  AlertIcon,
  ToolsIcon,
  PulseIcon,
  HeadsetIcon,
  PinIcon,
  ArrowCircleIcon,
  ArrowRightIcon,
} from '@/components/marketing/icons';
import { getActiveSites, getActivePackages, getPublishedReviews, getSiteSettings } from '@/lib/data/public';

const TILES = [
  { href: '/packages', label: 'Packages', Icon: PackageIcon, tint: 'linear-gradient(160deg,#0f4d66 0%,#0a2c3d 100%)' },
  { href: '/hotspot', label: 'Hotspot', Icon: HotspotIcon, tint: 'linear-gradient(160deg,#0d5a73 0%,#082433 100%)' },
  { href: '/shop', label: 'Shop', Icon: CartIcon, tint: 'linear-gradient(160deg,#124a5e 0%,#0a2230 100%)' },
  { href: '/track', label: 'Track Request', Icon: TrackIcon, tint: 'linear-gradient(160deg,#0e5268 0%,#0a2a3a 100%)' },
  { href: '/report-issue', label: 'Report an Issue', Icon: AlertIcon, tint: 'linear-gradient(160deg,#0c4258 0%,#071f2c 100%)' },
];

const SERVICES = [
  {
    href: '/packages',
    title: 'Home and business plans',
    body: 'Compare speeds and prices, then pick the plan that suits your household or shop.',
    Icon: PackageIcon,
  },
  {
    href: '/hotspot',
    title: 'Hotspot internet',
    body: 'Pay as you go. Buy a voucher, connect, and use it for as long as it lasts.',
    Icon: HotspotIcon,
  },
  {
    href: '/get-connected',
    title: 'Installation requests',
    body: 'Request an install and get a ticket number to follow it from first call to first connection.',
    Icon: ToolsIcon,
  },
  {
    href: '/shop',
    title: 'Equipment shop',
    body: 'Routers, cables and accessories, paid for securely with M-Pesa.',
    Icon: CartIcon,
  },
  {
    href: '/status',
    title: 'Network status',
    body: 'See at a glance whether each of our sites is running normally.',
    Icon: PulseIcon,
  },
  {
    href: '/report-issue',
    title: 'Local support',
    body: 'Something not working? Report it and the team that looks after your site picks it up.',
    Icon: HeadsetIcon,
  },
];

export default async function HomePage() {
  const [sites, packages, reviews, settings] = await Promise.all([
    getActiveSites(),
    getActivePackages(),
    getPublishedReviews(),
    getSiteSettings(),
  ]);

  // Only show contact buttons that are actually configured — no placeholder numbers.
  const contact = settings.company_contact ?? {};
  const phone: string | undefined = contact.phone || undefined;
  const whatsapp: string | undefined = contact.whatsapp || contact.phone || undefined;

  return (
    <>
      <SiteHeader />
      <StatusStrip sites={sites} />

      <main>
        {/* HERO */}
        <section className="relative isolate overflow-hidden border-b border-paper-200/50">
          <HeroPhoto />
          <div className="container-page relative flex min-h-[720px] sm:min-h-[800px] lg:min-h-[820px] flex-col items-center justify-start pt-14 sm:pt-20 text-center">
            <p className="animate-fade-up text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-ink-800">
              Connect beyond limits
            </p>
            <h1 className="mt-5 font-display uppercase leading-[0.95] text-ink-950">
              <span className="animate-fade-up text-[56px] sm:text-[88px] lg:text-[108px] font-light tracking-[0.01em]" style={{ animationDelay: '90ms' }}>Reliable </span>
              <span className="animate-fade-up text-[56px] sm:text-[88px] lg:text-[108px] font-bold tracking-[0.01em]" style={{ animationDelay: '180ms' }}>Internet</span>
              <span className="animate-fade-up mt-1 block text-[20px] sm:text-[28px] font-medium tracking-[0.3em] text-signal-600" style={{ animationDelay: '300ms' }}>
                Built around you
              </span>
            </h1>
            <p className="animate-fade-up mt-5 max-w-xl text-[15px] sm:text-base leading-relaxed text-ink-800" style={{ animationDelay: '400ms' }}>
              Fast, dependable internet for homes and businesses, with straightforward pricing and a support team
              that is local.
            </p>
            <div className="animate-fade-up mt-8 flex flex-col sm:flex-row gap-3 w-full sm:w-auto" style={{ animationDelay: '500ms' }}>
              <Link href="/get-connected" className="btn-primary">Get Connected</Link>
              <Link href="/packages" className="btn-secondary">View Packages</Link>
            </div>
          </div>
          <a
            href="#explore"
            aria-label="Scroll to services"
            className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 text-ink-800 hover:text-ink-950 transition-colors"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </section>

        {/* HEX TILES */}
        <section id="explore" className="scroll-mt-24 container-page pt-14 sm:pt-20">
          <Reveal>
            <HexTiles tiles={TILES} />
          </Reveal>
        </section>

        {/* SERVICES */}
        <section className="container-page section-py">
          <Reveal className="text-center">
            <p className="eyebrow">What we offer</p>
            <h2 className="mx-auto mt-3 max-w-xl text-4xl sm:text-5xl font-semibold leading-[1.05] text-ink-950">
              Everything you need to get online and stay online
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm sm:text-[15px] leading-relaxed text-ink-700">
              From the first installation request to everyday support, it all happens in one place.
            </p>
          </Reveal>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(({ href, title, body, Icon }, i) => (
              <li key={href}>
                <Reveal delay={(i % 3) * 90} className="h-full">
                <Link href={href} className="card card-hover group flex h-full flex-col items-center px-6 py-8 text-center transition-transform duration-300 hover:-translate-y-1">
                  <span className="relative flex h-16 w-16 items-center justify-center">
                    <span className="absolute left-3 top-3 h-10 w-10 rounded-full bg-signal-400/30 blur-[2px]" aria-hidden="true" />
                    <Icon className="relative h-14 w-14 text-ink-950" />
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold text-signal-600">{title}</h3>
                  <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-ink-800">{body}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-display text-[13px] font-semibold uppercase tracking-[0.16em] text-signal-600">
                    Learn more
                    <ArrowCircleIcon className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* PACKAGES + COVERAGE */}
        <section className="border-y border-paper-200/60 bg-paper-100/40">
          <div className="container-page section-py grid gap-6 lg:grid-cols-[1.35fr_1fr] items-start">
            <Reveal className="card overflow-hidden">
              <div className="p-6 sm:p-8 pb-5">
                <p className="eyebrow">Packages</p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-ink-950">Choose a package</h2>
                <p className="mt-2 text-sm text-ink-700">Pick a package that suits your needs.</p>
              </div>
              {packages.length > 0 ? (
                <ul className="divide-y divide-paper-200 border-t border-paper-200">
                  {packages.slice(0, 4).map((pkg) => (
                    <li key={pkg.id} className="flex items-center gap-4 px-6 sm:px-8 py-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-signal-400/60 bg-signal-500/15 text-signal-600">
                        <WifiIcon className="h-6 w-6" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-ink-950 truncate">{pkg.name}</p>
                        <p className="text-sm text-ink-700">
                          {pkg.speed_mbps} Mbps • {pkg.duration_days} days
                        </p>
                      </div>
                      <p className="hidden sm:block font-display text-xl font-semibold text-ink-950 whitespace-nowrap">
                        KSh {Number(pkg.price_kes).toLocaleString()}
                      </p>
                      <Link
                        href={`/get-connected?package=${pkg.id}`}
                        className="btn-primary !h-9 !px-4"
                        aria-label={`Get ${pkg.name} for KSh ${Number(pkg.price_kes).toLocaleString()}`}
                      >
                        <span className="sm:hidden mr-1 normal-case tracking-normal">KSh {Number(pkg.price_kes).toLocaleString()}</span>
                        Get
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="border-t border-paper-200 p-6 text-sm text-ink-700">Packages will appear here soon.</p>
              )}
              <div className="border-t border-paper-200 px-6 sm:px-8 py-4">
                <Link href="/packages" className="text-sm font-semibold text-signal-600 hover:text-ink-950">
                  Compare all packages <ArrowRightIcon className="ml-1 inline h-4 w-4 -mt-0.5" />
                </Link>
              </div>
            </Reveal>

            <div id="coverage" className="scroll-mt-24">
            <Reveal className="card p-6 sm:p-8" delay={120}>
              <div className="flex items-center gap-3">
                <PinIcon className="h-8 w-8 text-signal-600" />
                <h2 className="text-3xl font-semibold text-ink-950">Where we operate</h2>
              </div>
              <p className="mt-2 text-sm text-ink-700">Is SciFi available where you live?</p>
              {sites.length > 0 ? (
                <ul className="mt-5 divide-y divide-paper-200 rounded-xl border border-paper-200">
                  {sites.map((site) => (
                    <li key={site.id} className="flex items-center justify-between px-4 py-3 text-sm">
                      <span className="font-medium text-ink-950">{site.name}</span>
                      <span className="flex items-center gap-2 text-ink-700">
                        <span
                          className={`h-2 w-2 rounded-full ${site.network_status === 'operational' ? 'bg-status-good' : 'bg-status-warn'}`}
                          aria-hidden="true"
                        />
                        {site.network_status === 'operational' ? 'Operational' : 'Service notice'}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-5 text-sm text-ink-700">Service locations will appear here once configured.</p>
              )}
            </Reveal>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS — a real sequence, so numbered */}
        <section className="container-page section-py">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold text-ink-950">From request to connected</h2>
          <Reveal className="mt-10"><ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-paper-200 bg-paper-200">
            <Step n={1} title="Choose your package" body="Compare speeds and pricing for your area." />
            <Step n={2} title="Submit your request" body="We generate a ticket number the moment you apply." />
            <Step n={3} title="Track your installation" body="Follow your status from request to install." />
            <Step n={4} title="Get connected" body="Your technician arrives and you're online." />
          </ol></Reveal>
        </section>

        {/* PROMO / HELP BANNER */}
        <section className="container-page pb-14 sm:pb-20">
          <Reveal className="relative overflow-hidden rounded-2xl border border-paper-200">
            <div className="absolute inset-0" aria-hidden="true">
              <HeroBackdrop uid="promo" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-surface-dark via-surface-dark/85 to-surface-dark/30" aria-hidden="true" />
            <div className="relative px-6 py-10 sm:px-12 sm:py-14 max-w-2xl">
              <p className="eyebrow !text-signal-400">Need help?</p>
              <h2 className="mt-3 text-4xl sm:text-5xl font-semibold leading-[1.05] text-white">
                Talk to the team that looks after your network
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80">
                Having trouble connecting? Reach us directly, or report the issue and follow it with your ticket
                number.
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-signal-400" />Track a request</li>
                <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-signal-400" />Report an issue</li>
              </ul>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                {whatsapp && (
                  <a
                    href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-success"
                  >
                    Chat on WhatsApp
                  </a>
                )}
                {phone && (
                  <a href={`tel:${phone}`} className="btn-secondary !border-white/50 !text-white">
                    Call Support
                  </a>
                )}
                <Link href="/track" className="btn-primary !text-white">Track Request</Link>
                {!whatsapp && !phone && (
                  <Link href="/contact" className="btn-secondary !border-white/50 !text-white">Contact us</Link>
                )}
              </div>
            </div>
          </Reveal>
        </section>

        {/* AGENT PROGRAM */}
        <section id="agents" className="scroll-mt-20 border-t border-paper-200/60">
          <div className="container-page section-py">
            <Reveal className="card p-8 sm:p-12">
              <div className="flex flex-col lg:flex-row lg:items-center gap-8 justify-between">
                <div className="max-w-lg">
                  <p className="eyebrow">Agent Program</p>
                  <h2 className="mt-3 text-4xl font-semibold text-ink-950">Become a SciFi Networks agent</h2>
                  <p className="mt-3 text-ink-700">
                    Help keep your neighbourhood connected — look after local equipment, report issues, and support
                    customers nearby.
                  </p>
                  <Link href="/contact" className="btn-primary mt-6">
                    Contact a site office
                  </Link>
                </div>
                <ol className="grid grid-cols-2 gap-x-6 gap-y-5 sm:min-w-[320px]">
                  <AgentStep n={1} label="Look after local equipment" />
                  <AgentStep n={2} label="Report network issues" />
                  <AgentStep n={3} label="Help customers" />
                  <AgentStep n={4} label="Earn free internet vouchers" />
                </ol>
              </div>
            </Reveal>
          </div>
        </section>

        <ReviewsSection reviews={reviews} />
      </main>

      <SiteFooter />
    </>
  );
}

function Step({ n, title, body }: { n: number; title: string; body: string }) {
  return (
    <li className="bg-paper-50 p-6 sm:p-7">
      <span className="font-display text-5xl font-light text-signal-400">{String(n).padStart(2, '0')}</span>
      <p className="mt-3 font-display text-xl font-semibold text-ink-950">{title}</p>
      <p className="mt-1.5 text-sm text-ink-700 leading-relaxed">{body}</p>
    </li>
  );
}

function AgentStep({ n, label }: { n: number; label: string }) {
  return (
    <li className="flex items-start gap-2.5">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-signal-400/60 text-[11px] font-semibold text-signal-600">
        {n}
      </span>
      <span className="text-sm text-ink-800 leading-snug">{label}</span>
    </li>
  );
}
