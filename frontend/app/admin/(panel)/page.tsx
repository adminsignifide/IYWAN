'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/auth';
import { FileText, Users, CalendarDays, Handshake, Mail, Image as ImageIcon, ArrowRight } from 'lucide-react';

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [recent, setRecent] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const [pages, team, events, partners, media, enquiries, logs] = await Promise.all([
        apiFetch('/pages/admin/all').then((r) => r.json()).catch(() => ({})),
        apiFetch('/team/admin/all').then((r) => r.json()).catch(() => ({})),
        apiFetch('/events/admin/all').then((r) => r.json()).catch(() => ({})),
        apiFetch('/partnerships/admin/all').then((r) => r.json()).catch(() => ({})),
        apiFetch('/media?limit=1').then((r) => r.json()).catch(() => ({})),
        apiFetch('/enquiries/stats').then((r) => r.json()).catch(() => ({})),
        apiFetch('/admin/audit-logs').then((r) => r.json()).catch(() => ({})),
      ]);
      setStats({
        pages: pages.pages?.length ?? 0,
        drafts: pages.pages?.filter((p: any) => p.status === 'DRAFT').length ?? 0,
        team: team.members?.length ?? 0,
        events: events.events?.filter((e: any) => e.status === 'UPCOMING' || e.status === 'PLANNED').length ?? 0,
        partners: partners.partners?.length ?? 0,
        media: media.total ?? 0,
        enquiries: enquiries.total ?? 0,
        unread: enquiries.unread ?? 0,
      });
      setRecent((logs.logs || []).slice(0, 8));
    })();
  }, []);

  const cards = [
    { label: 'Published Pages', value: stats?.pages, icon: FileText, href: '/admin/pages' },
    { label: 'Draft Content', value: stats?.drafts, icon: FileText, href: '/admin/pages' },
    { label: 'Team Members', value: stats?.team, icon: Users, href: '/admin/team' },
    { label: 'Active Events', value: stats?.events, icon: CalendarDays, href: '/admin/events' },
    { label: 'Partnerships', value: stats?.partners, icon: Handshake, href: '/admin/partnerships' },
    { label: 'Media Assets', value: stats?.media, icon: ImageIcon, href: '/admin/media' },
    { label: 'Enquiries', value: stats?.enquiries, badge: stats?.unread ? `${stats.unread} new` : null, icon: Mail, href: '/admin/enquiries' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-navy">Dashboard</h1>
      <p className="mt-1 text-sm text-slate-500">Overview of your website content and activity.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="card flex items-center justify-between p-5 transition-shadow hover:shadow-lift">
            <div>
              <p className="text-sm text-slate-500">{c.label}</p>
              <p className="mt-1 text-3xl font-extrabold text-navy">{c.value ?? '—'}</p>
              {c.badge && <span className="mt-1 inline-block rounded-full bg-green/10 px-2 py-0.5 text-xs font-bold text-green-700">{c.badge}</span>}
            </div>
            <c.icon className="h-8 w-8 text-slate-300" />
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="font-bold text-navy">Recent activity</h2>
          <ul className="mt-4 divide-y divide-slate-100">
            {recent.length === 0 && <li className="py-4 text-sm text-slate-400">No activity yet.</li>}
            {recent.map((l) => (
              <li key={l.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <span className="font-semibold text-navy">{l.action}</span>
                  <span className="ml-2 text-slate-500">{l.entity}{l.entityId ? ` #${l.entityId.slice(0, 8)}` : ''}</span>
                </div>
                <span className="text-xs text-slate-400">{new Date(l.createdAt).toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-6">
          <h2 className="font-bold text-navy">Quick actions</h2>
          <div className="mt-4 grid gap-3">
            {[
              { label: 'Create a page', href: '/admin/pages' },
              { label: 'Upload media', href: '/admin/media' },
              { label: 'Add team member', href: '/admin/team' },
              { label: 'Manage enquiries', href: '/admin/enquiries' },
              { label: 'Edit theme', href: '/admin/themes' },
              { label: 'Preview website', href: '/', external: true },
            ].map((a) => (
              <Link key={a.label} href={a.href} target={a.external ? '_blank' : undefined}
                className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-navy transition-colors hover:border-aqua hover:text-aqua">
                {a.label} <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
