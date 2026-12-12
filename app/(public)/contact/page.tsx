import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/marketing/site-header';
import { SiteFooter } from '@/components/marketing/site-footer';
import { PageHero } from '@/components/marketing/page-hero';
import { Reveal } from '@/components/ui/reveal';
import { PhoneIcon, ChatIcon, MailIcon, ClockIcon, PinIcon, TrackIcon } from '@/components/marketing/icons';
import { getActiveSites, getSiteSettings } from '@/lib/data/public';
import { ContactForm } from '@/components/marketing/contact-form';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with SciFi Networks: phone, WhatsApp, email, or send us a message directly.',
};

function InfoRow({
  Icon,
  label,
  children,
}: {
  Icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 px-5 py-4">
      <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-signal-400/50 bg-signal-500/10 text-signal-600">
        <Icon className="h-6 w-6" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-700">{label}</p>
        <div className="mt-1 text-ink-950">{children}</div>
      </div>
    </div>
  );
}

export default async function ContactPage() {
  const [sites, settings] = await Promise.all([getActiveSites(), getSiteSettings()]);
  const contact = settings.company_contact ?? {};
  // Only show contact details that are actually configured: no placeholder numbers.
  const phone: string | undefined = contact.phone || undefined;
  const whatsapp: string | undefined = contact.whatsapp || contact.phone || undefined;
  const email: string | undefined = contact.email || undefined;
  const linkCls = 'font-medium text-signal-600 hover:text-ink-950 break-all';

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Contact"
          title="Talk to us"
          intro="Have a question before signing up, or need to reach a specific site office? We are here."
          Icon={ChatIcon}
        />

        <div className="container-page section-py grid gap-8 lg:grid-cols-[1fr_1.15fr] items-start">
          <Reveal>
            <div className="card divide-y divide-paper-200 overflow-hidden">
              {phone && (
                <InfoRow Icon={PhoneIcon} label="Phone">
                  <a href={`tel:${phone}`} className={linkCls}>{phone}</a>
                </InfoRow>
              )}
              {whatsapp && (
                <InfoRow Icon={ChatIcon} label="WhatsApp">
                  <a href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className={linkCls}>
                    {whatsapp}
                  </a>
                </InfoRow>
              )}
              {email && (
                <InfoRow Icon={MailIcon} label="Email">
                  <a href={`mailto:${email}`} className={linkCls}>{email}</a>
                </InfoRow>
              )}
              {!phone && !whatsapp && !email && (
                <InfoRow Icon={MailIcon} label="Message us">
                  <p className="text-sm text-ink-800">Use the form and we will reply as soon as we can.</p>
                </InfoRow>
              )}
              <InfoRow Icon={ClockIcon} label="Business hours">
                <p>Monday to Saturday, 8:00 AM to 6:00 PM</p>
              </InfoRow>
              {sites.length > 0 && (
                <InfoRow Icon={PinIcon} label="Service locations">
                  <ul className="space-y-0.5">
                    {sites.map((s) => (
                      <li key={s.id}>{s.name}</li>
                    ))}
                  </ul>
                </InfoRow>
              )}
              <InfoRow Icon={TrackIcon} label="Already a customer?">
                <p className="text-sm text-ink-800">
                  <Link href="/track" className="font-medium text-signal-600 hover:text-ink-950">Track your request</Link> is the
                  fastest way to follow up or report an issue.
                </p>
              </InfoRow>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:sticky lg:top-28">
            <div className="card p-6 sm:p-8">
              <h2 className="text-3xl font-semibold text-ink-950">Send a message</h2>
              <p className="mt-1 mb-6 text-sm text-ink-700">We read every message.</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
