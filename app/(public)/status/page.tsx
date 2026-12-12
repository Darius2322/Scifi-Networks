import type { Metadata } from 'next';
import { SiteHeader } from '@/components/marketing/site-header';
import { SiteFooter } from '@/components/marketing/site-footer';
import { PageHero } from '@/components/marketing/page-hero';
import { PulseIcon, CheckIcon, AlertIcon } from '@/components/marketing/icons';
import { getActiveSites, getActiveOutagesBySite, getActiveMaintenanceNotices } from '@/lib/data/public';

export const metadata: Metadata = {
  title: 'Network Status',
  description: 'Live network status for all SciFi Networks service locations.',
};

export const revalidate = 30;

const STATUS_LABEL: Record<string, string> = {
  operational: 'Operational',
  partial_outage: 'Partial Outage',
  major_outage: 'Major Outage',
  maintenance: 'Maintenance',
};

const STATUS_STYLE: Record<string, string> = {
  operational: 'bg-status-good/10 text-status-good',
  partial_outage: 'bg-status-warn/10 text-status-warn',
  major_outage: 'bg-status-bad/10 text-status-bad',
  maintenance: 'bg-status-warn/10 text-status-warn',
};

const STATUS_DOT: Record<string, string> = {
  operational: 'bg-status-good',
  partial_outage: 'bg-status-warn',
  major_outage: 'bg-status-bad',
  maintenance: 'bg-status-warn',
};

export default async function StatusPage() {
  const [sites, outages, maintenanceNotices] = await Promise.all([
    getActiveSites(),
    getActiveOutagesBySite(),
    getActiveMaintenanceNotices(),
  ]);

  const allOperational = sites.length > 0 && sites.every((s) => s.network_status === 'operational');

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Network status"
          title="Live network status"
          intro="Status for every SciFi Networks service location. This page updates automatically."
          Icon={PulseIcon}
        >
          {sites.length > 0 && (
            <div
              className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-sm font-semibold ${
                allOperational
                  ? 'border-status-good/40 bg-status-good/10 text-status-good'
                  : 'border-status-warn/40 bg-status-warn/10 text-status-warn'
              }`}
            >
              {allOperational ? <CheckIcon className="h-4 w-4" /> : <AlertIcon className="h-4 w-4" />}
              {allOperational ? 'All systems operational' : 'Some locations have an active notice'}
            </div>
          )}
        </PageHero>

        <div className="container-page section-py max-w-3xl">
          <div className="card divide-y divide-paper-200 overflow-hidden">
            {sites.length === 0 ? (
              <p className="p-5 text-sm text-ink-700">Status information is not available right now.</p>
            ) : (
              sites.map((site) => (
                <div key={site.id} id={site.slug} className="flex scroll-mt-28 items-center justify-between gap-4 px-5 py-4">
                  <p className="flex items-center gap-3 font-medium text-ink-950">
                    <span className="relative flex h-2.5 w-2.5">
                      {site.network_status === 'operational' && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-good opacity-50" />
                      )}
                      <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${STATUS_DOT[site.network_status] ?? 'bg-status-good'}`} />
                    </span>
                    {site.name}
                  </p>
                  <span className={`badge ${STATUS_STYLE[site.network_status] ?? STATUS_STYLE.operational}`}>
                    {STATUS_LABEL[site.network_status] ?? 'Operational'}
                  </span>
                </div>
              ))
            )}
          </div>

        {maintenanceNotices.length > 0 && (
          <div className="mt-12">
            <h2 className="text-3xl font-semibold text-ink-950">Scheduled maintenance</h2>
            <div className="mt-4 space-y-4">
              {maintenanceNotices.map((notice: any) => {
                const site = Array.isArray(notice.sites) ? notice.sites[0] : notice.sites;
                return (
                  <div key={notice.id} className="card border-signal-500/30 bg-signal-500/5 p-5">
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-medium text-ink-950">{notice.title}</p>
                      <span className="text-xs uppercase tracking-wide text-signal-600 font-semibold whitespace-nowrap">
                        {notice.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-ink-700">
                      {site?.name ?? 'All sites'}
                      {notice.affected_service && ` · ${notice.affected_service}`}
                    </p>
                    {notice.description && <p className="mt-2 text-sm text-ink-800">{notice.description}</p>}
                    <p className="mt-2 text-sm text-ink-700">
                      Starts {new Date(notice.starts_at).toLocaleString('en-KE', { dateStyle: 'medium', timeStyle: 'short' })}
                      {notice.ends_at && ` · Expected end ${new Date(notice.ends_at).toLocaleString('en-KE', { dateStyle: 'medium', timeStyle: 'short' })}`}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {outages.length > 0 && (
          <div className="mt-12">
            <h2 className="text-3xl font-semibold text-ink-950">Active incidents</h2>
            <div className="mt-4 space-y-4">
              {outages.map((outage) => {
                const site = sites.find((s) => s.id === outage.site_id);
                return (
                  <div key={outage.id} className="card border-status-warn/30 bg-status-warn/5 p-5">
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-medium text-ink-950">
                        {outage.title} {site && <span className="text-ink-700">— {site.name}</span>}
                      </p>
                      <span className="text-xs uppercase tracking-wide text-status-warn font-semibold whitespace-nowrap">
                        {outage.status.replace('_', ' ')}
                      </span>
                    </div>
                    {outage.affected_area && (
                      <p className="mt-1.5 text-sm text-ink-700">Affected area: {outage.affected_area}</p>
                    )}
                    <p className="mt-1.5 text-sm text-ink-700">
                      Started {new Date(outage.started_at).toLocaleString('en-KE', { dateStyle: 'medium', timeStyle: 'short' })}
                      {outage.expected_resolution_at &&
                        ` · Expected resolution ${new Date(outage.expected_resolution_at).toLocaleString('en-KE', {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}`}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {outages.length === 0 && sites.length > 0 && (
          <p className="mt-8 flex items-center gap-2 text-sm font-medium text-status-good"><CheckIcon className="h-4 w-4" />No active incidents reported.</p>
        )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
