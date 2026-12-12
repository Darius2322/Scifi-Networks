import { redirect } from 'next/navigation';
import Link from 'next/link';
import type { ComponentType } from 'react';
import { getAppUserSession, ADMIN_ROLES } from '@/lib/auth/app-session';
import { getAdminOverview } from '@/lib/data/admin';
import { AdminShell } from '@/components/admin/admin-shell';
import { UsersIcon, ToolsIcon, HeadsetIcon, PinIcon, PackageIcon } from '@/components/marketing/icons';

export default async function AdminOverviewPage() {
  const session = await getAppUserSession();
  if (!session) redirect('/wp-admin/login');
  if (!ADMIN_ROLES.includes(session.role)) redirect('/wp-admin/login');
  if (session.must_change_password) redirect('/staff/change-password');

  const { sites, stats, recentVouchers } = await getAdminOverview();
  const firstName = String(session.full_name ?? '').split(' ')[0];
  const today = new Date().toLocaleDateString('en-KE', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <AdminShell fullName={session.full_name}>
      <p className="eyebrow">{today}</p>
      <h1 className="mt-2 text-4xl sm:text-5xl font-semibold text-ink-950">
        {firstName ? `Welcome back, ${firstName}` : 'Overview'}
      </h1>
      <p className="mt-2 text-sm text-ink-700">Here is what is happening across your network today.</p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <Stat label="Total customers" value={stats.totalCustomers} Icon={UsersIcon} />
        <Stat label="Pending installations" value={stats.pendingInstallations} Icon={ToolsIcon} />
        <Stat label="Open tickets" value={stats.openTickets} Icon={HeadsetIcon} />
        <Stat label="Active agents" value={stats.activeAgents} Icon={UsersIcon} />
        <Stat label="Active sites" value={stats.activeSites} Icon={PinIcon} />
        <Stat label="Staff" value={stats.staffCount} Icon={UsersIcon} />
        <Stat label="Inventory alerts" value={stats.inventoryAlerts} Icon={PackageIcon} warn={stats.inventoryAlerts > 0} />
      </div>

      <h2 className="mt-12 text-3xl font-semibold text-ink-950">Sites</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {sites.map((site) => (
          <Link key={site.id} href={`/wp-admin/sites/${site.id}`} className="card card-hover p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-xl font-semibold text-ink-950">{site.name}</p>
              <span
                className={`badge ${
                  site.network_status === 'operational' ? 'bg-status-good/10 text-status-good' : 'bg-status-warn/10 text-status-warn'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${site.network_status === 'operational' ? 'bg-status-good' : 'bg-status-warn'}`}
                  aria-hidden="true"
                />
                {site.network_status.replace('_', ' ')}
              </span>
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-2 text-sm">
              <div>
                <dt className="text-xs text-ink-700">Customers</dt>
                <dd className="font-display text-2xl font-semibold text-ink-950">{site.customerCount}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-700">Open tickets</dt>
                <dd className="font-display text-2xl font-semibold text-ink-950">{site.openTicketCount}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-700">Inventory alerts</dt>
                <dd className={`font-display text-2xl font-semibold ${site.inventoryAlertCount > 0 ? 'text-status-warn' : 'text-ink-950'}`}>
                  {site.inventoryAlertCount}
                </dd>
              </div>
            </dl>
          </Link>
        ))}
      </div>

      <h2 className="mt-12 text-3xl font-semibold text-ink-950">Recent voucher activity</h2>
      <div className="card mt-4 overflow-hidden">
        {recentVouchers.length === 0 ? (
          <p className="p-5 text-sm text-ink-700">No vouchers issued yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-paper-200 bg-paper-100 text-left text-xs uppercase tracking-wider text-ink-700">
                <tr>
                  <th className="p-3 font-semibold">Code</th>
                  <th className="p-3 font-semibold">Status</th>
                  <th className="p-3 font-semibold">Issued</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-paper-200">
                {recentVouchers.map((v: any) => (
                  <tr key={v.id} className="hover:bg-paper-100/60">
                    <td className="p-3 font-medium text-ink-950">{v.code}</td>
                    <td className="p-3 capitalize text-ink-800">{v.status}</td>
                    <td className="p-3 text-ink-700">{new Date(v.issued_at).toLocaleDateString('en-KE', { dateStyle: 'medium' })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  );
}

function Stat({
  label,
  value,
  Icon,
  warn,
}: {
  label: string;
  value: number;
  Icon: ComponentType<{ className?: string }>;
  warn?: boolean;
}) {
  return (
    <div className="card p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <span
          className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
            warn ? 'border-status-warn/40 bg-status-warn/10 text-status-warn' : 'border-signal-400/50 bg-signal-500/10 text-signal-600'
          }`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <p className={`font-display text-4xl font-semibold ${warn ? 'text-status-warn' : 'text-ink-950'}`}>{value}</p>
      </div>
      <p className="mt-3 text-sm text-ink-700">{label}</p>
    </div>
  );
}
