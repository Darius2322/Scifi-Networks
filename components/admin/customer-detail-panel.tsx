'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function CustomerDetailPanel({ customer, installations, tickets, payments, agent, lastVoucher }: any) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const site = Array.isArray(customer.sites) ? customer.sites[0] : customer.sites;

  async function toggleSuspend() {
    const confirmed = window.confirm(customer.is_suspended ? 'Reactivate this customer account?' : 'Pause this customer account?');
    if (!confirmed) return;
    setSubmitting(true);
    await fetch(`/api/admin/customers/${customer.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_suspended: !customer.is_suspended }),
    });
    setSubmitting(false);
    router.refresh();
  }

  async function handleDelete() {
    const confirmed = window.confirm('Permanently delete this customer? This cannot be undone.');
    if (!confirmed) return;
    setSubmitting(true);
    await fetch(`/api/admin/customers/${customer.id}/delete`, { method: 'DELETE' });
    router.push('/wp-admin/customers');
  }

  async function resendVoucher() {
    if (!lastVoucher) return;
    await fetch(`/api/admin/vouchers/${lastVoucher.id}/resend`, { method: 'POST' });
    window.alert('Voucher reminder sent.');
  }

  async function handleEditSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    await fetch(`/api/admin/customers/${customer.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(formData.entries())),
    });
    setSubmitting(false);
    setEditing(false);
    router.refresh();
  }

  return (
    <div>
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-4xl font-semibold text-ink-950">{customer.full_name}</h1>
          <p className="mt-1 text-sm text-ink-800/70">
            {customer.phone} {customer.email && `· ${customer.email}`} · {site?.name ?? 'No site'}
          </p>
          <p className="mt-1 text-xs text-ink-800/50">
            Joined {new Date(customer.created_at).toLocaleDateString('en-KE', { dateStyle: 'medium' })}
            {customer.is_agent && <span className="ml-2 text-signal-500">Agent</span>}
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setEditing((v) => !v)} className="rounded-xl border border-paper-200 px-4 py-2 text-sm font-medium text-ink-950">
            {editing ? 'Cancel' : 'Edit'}
          </button>
          <button
            onClick={toggleSuspend}
            disabled={submitting}
            className={`px-4 py-2 text-sm font-medium ${customer.is_suspended ? 'bg-status-good/10 text-status-good' : 'bg-status-warn/10 text-status-warn'}`}
          >
            {customer.is_suspended ? 'Reactivate' : 'Pause'}
          </button>
          <button onClick={handleDelete} disabled={submitting} className="bg-status-bad/10 px-4 py-2 text-sm font-medium text-status-bad">
            Delete
          </button>
        </div>
      </div>

      {editing && (
        <form onSubmit={handleEditSubmit} className="mt-5 rounded-xl border border-paper-200 p-5 grid sm:grid-cols-2 gap-4 max-w-xl">
          <div>
            <label className="block text-sm font-medium text-ink-950">Full name</label>
            <input name="full_name" defaultValue={customer.full_name} className="mt-1.5 w-full rounded-xl border border-paper-200 bg-paper-50 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink-950">Phone</label>
            <input name="phone" defaultValue={customer.phone ?? ''} className="mt-1.5 w-full rounded-xl border border-paper-200 bg-paper-50 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink-950">Email</label>
            <input name="email" defaultValue={customer.email ?? ''} className="mt-1.5 w-full rounded-xl border border-paper-200 bg-paper-50 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink-950">Estate / area</label>
            <input name="estate_area" defaultValue={customer.estate_area ?? ''} className="mt-1.5 w-full rounded-xl border border-paper-200 bg-paper-50 px-3 py-2 text-sm" />
          </div>
          <button type="submit" disabled={submitting} className="rounded-xl sm:col-span-2 bg-signal-500 text-white py-2 text-sm font-medium">
            Save changes
          </button>
        </form>
      )}

      {agent && (
        <div className="mt-6 rounded-xl border border-paper-200 p-5 max-w-xl">
          <h2 className="text-sm font-medium text-ink-950">Agent voucher status</h2>
          {lastVoucher ? (
            <div className="mt-2 flex items-center justify-between">
              <div>
                <p className="font-medium text-ink-950">{lastVoucher.code}</p>
                <p className="text-sm text-ink-800/60 capitalize">
                  {lastVoucher.status} · issued {new Date(lastVoucher.issued_at).toLocaleDateString('en-KE', { dateStyle: 'medium' })}
                  {lastVoucher.expires_at && ` · expires ${new Date(lastVoucher.expires_at).toLocaleDateString('en-KE', { dateStyle: 'medium' })}`}
                </p>
              </div>
              <button onClick={resendVoucher} className="text-sm font-medium text-signal-500 hover:text-signal-600">
                Resend
              </button>
            </div>
          ) : (
            <p className="mt-2 text-sm text-ink-800/60">No vouchers issued yet.</p>
          )}
          <p className="mt-3 text-xs text-ink-800/50">
            Auto-issuance: {agent.auto_issue_vouchers ? `On (every ${agent.voucher_duration_days} days)` : 'Off'} — manage from the Agents page.
          </p>
        </div>
      )}

      <div className="mt-8 grid lg:grid-cols-3 gap-5">
        <ListPanel title="Installations" items={installations} render={(i: any) => (
          <>
            <p className="font-medium text-ink-950">{i.ticket_number}</p>
            <p className="text-ink-800/60 capitalize">{i.status.replace('_', ' ')}</p>
          </>
        )} />
        <ListPanel title="Tickets" items={tickets} render={(t: any) => (
          <>
            <p className="font-medium text-ink-950">{t.subject}</p>
            <p className="text-ink-800/60">{t.ticket_number} · {t.status.replace('_', ' ')}</p>
          </>
        )} />
        <ListPanel title="Payments" items={payments} render={(p: any) => (
          <>
            <p className="font-medium text-ink-950">KES {Number(p.amount_kes).toLocaleString()}</p>
            <p className="text-ink-800/60 capitalize">{p.method} · {p.status}</p>
          </>
        )} />
      </div>

      <div className="mt-8 rounded-xl border border-paper-200 p-5">
        <h2 className="text-sm font-medium text-ink-950">Activity timeline</h2>
        <ActivityTimeline installations={installations} tickets={tickets} payments={payments} />
      </div>
    </div>
  );
}

function ActivityTimeline({ installations, tickets, payments }: any) {
  const events = [
    ...installations.map((i: any) => ({ at: i.created_at, label: `Installation ${i.ticket_number} — ${i.status.replace('_', ' ')}` })),
    ...tickets.map((t: any) => ({ at: t.created_at, label: `Ticket: ${t.subject} — ${t.status.replace('_', ' ')}` })),
    ...payments.map((p: any) => ({ at: p.created_at, label: `Payment of KES ${Number(p.amount_kes).toLocaleString()} — ${p.status}` })),
  ].sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());

  if (events.length === 0) {
    return <p className="mt-2 text-sm text-ink-800/60">No activity recorded yet.</p>;
  }

  return (
    <ul className="mt-3 space-y-3 max-h-72 overflow-y-auto">
      {events.map((e, i) => (
        <li key={i} className="text-sm border-b border-ink-950/5 pb-2">
          <p className="text-ink-800">{e.label}</p>
          <p className="text-xs text-ink-800/50">{new Date(e.at).toLocaleString('en-KE', { dateStyle: 'medium', timeStyle: 'short' })}</p>
        </li>
      ))}
    </ul>
  );
}

function ListPanel({ title, items, render }: { title: string; items: any[]; render: (item: any) => React.ReactNode }) {
  return (
    <div className="rounded-xl border border-paper-200 p-5">
      <h2 className="text-sm font-medium text-ink-950">{title}</h2>
      {items.length === 0 ? (
        <p className="mt-2 text-sm text-ink-800/60">Nothing yet.</p>
      ) : (
        <ul className="mt-2 divide-y divide-paper-200">
          {items.map((item) => (
            <li key={item.id} className="py-2.5 text-sm">
              {render(item)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
