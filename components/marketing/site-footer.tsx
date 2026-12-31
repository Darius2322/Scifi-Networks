import Link from 'next/link';
import { getSiteSettings, getActiveSites } from '@/lib/data/public';
import { ShareButton } from '@/components/ui/share-button';
import { BrandLogo } from '@/components/brand/brand-mark';

const SOCIAL_ICONS: Record<string, JSX.Element> = {
  facebook: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.5l.5-3H13.5V8.5c0-.9.3-1.5 1.6-1.5H16.5V4.3C16.2 4.3 15.1 4 13.9 4c-2.5 0-4.2 1.5-4.2 4.3V10.5H7v3h2.7V21H13.5z" />
    </svg>
  ),
  twitter: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 4l7.1 9.3L4.3 20h1.9l6-6.4 4.6 6.4H20l-7.4-9.8L19.1 4h-1.9l-5.5 6-4.3-6H4z" />
    </svg>
  ),
  instagram: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.2" />
      <circle cx="16.5" cy="7.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  ),
  tiktok: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 3v10.2a2.6 2.6 0 11-2.1-2.55V8.4a5 5 0 105 5V9.8a6 6 0 003.1.9V8.3a3.7 3.7 0 01-3.1-3.1V3H14z" />
    </svg>
  ),
};

export async function SiteFooter() {
  const [settings, sites] = await Promise.all([getSiteSettings(), getActiveSites()]);
  const social: Record<string, string> = settings.social_links ?? {};
  const activeSocial = Object.entries(social).filter(([, url]) => url);
  const contact = settings.company_contact ?? {};
  const phone: string | undefined = contact.phone || undefined;
  const email: string | undefined = contact.email || undefined;

  return (
    <footer className="relative bg-surface-dark text-white/90 border-t border-paper-200/60">
      {/* intro line between two rules */}
      <div className="container-page pt-14">
        <div className="border-y border-white/15 py-10 text-center">
          <BrandLogo variant="stacked" tone="onDark" height={150} className="mx-auto mb-8 max-w-full" />
          <p className="mx-auto max-w-2xl text-sm sm:text-[15px] leading-relaxed text-white/80">
            SciFi Networks runs its own local sites and its own support team. When you connect, report a
            problem or track a request, you deal with the people who actually look after the network.
          </p>
        </div>
      </div>

      <div className="container-page py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
        <FooterColumn
          title="Services"
          links={[
            { href: '/packages', label: 'Packages' },
            { href: '/hotspot', label: 'Hotspot' },
            { href: '/shop', label: 'Shop' },
            { href: '/get-connected', label: 'Get Connected' },
          ]}
        />
        <FooterColumn
          title="Support"
          links={[
            { href: '/track', label: 'Track Request' },
            { href: '/report-issue', label: 'Report an Issue' },
            { href: '/status', label: 'Network Status' },
            { href: '/faq', label: 'FAQ' },
          ]}
        />
        <FooterColumn
          title="Company"
          links={[
            { href: '/about', label: 'About Us' },
            { href: '/contact', label: 'Contact' },
            { href: '/#agents', label: 'Agent Program' },
            { href: '/terms', label: 'Terms' },
          ]}
        />
        <FooterColumn
          title="Locations"
          links={sites.map((s) => ({ href: `/status#${s.slug}`, label: s.name }))}
        />

        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-[0.08em] text-white">Contact Us</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/contact" className="link-line">General Inquiry</Link>
            </li>
            <li>
              <Link href="/report-issue" className="link-line">Request Support</Link>
            </li>
            {phone && (
              <li>
                <a href={`tel:${phone}`} className="link-line">{phone}</a>
              </li>
            )}
            {email && (
              <li>
                <a href={`mailto:${email}`} className="link-line break-all">{email}</a>
              </li>
            )}
          </ul>
          {activeSocial.length > 0 && (
            <div className="mt-5 flex gap-2">
              {activeSocial.map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={platform}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/40 text-white/80 transition-colors hover:border-signal-400 hover:text-signal-600"
                >
                  {SOCIAL_ICONS[platform] ?? null}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-page py-5 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-white/60">
          <span>© {new Date().getFullYear()} SciFi Networks. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link href="/wp-admin/login" className="hover:text-white transition-colors">
              Admin
            </Link>
            <Link href="/staff/login" className="hover:text-white transition-colors">
              Staff
            </Link>
            <ShareButton className="!text-white/60 hover:!text-white" />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="font-display text-lg font-semibold uppercase tracking-[0.08em] text-white">{title}</p>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="link-line">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
