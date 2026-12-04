'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getToken, getUser, clearSession, apiFetch } from '@/lib/auth';
import {
  LayoutDashboard, FileText, Image as ImageIcon, Users, Globe, CalendarDays,
  Handshake, TrendingUp, Mail, Menu as MenuIcon, Link2, Palette, UserCog, ScrollText, LogOut, Waves,
} from 'lucide-react';

const nav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/pages', label: 'Pages', icon: FileText },
  { href: '/admin/media', label: 'Media Library', icon: ImageIcon },
  { href: '/admin/team', label: 'Team', icon: Users },
  { href: '/admin/countries', label: 'Countries', icon: Globe },
  { href: '/admin/events', label: 'Events', icon: CalendarDays },
  { href: '/admin/partnerships', label: 'Partnerships', icon: Handshake },
  { href: '/admin/impact', label: 'Impact', icon: TrendingUp },
  { href: '/admin/enquiries', label: 'Enquiries', icon: Mail },
  { href: '/admin/navigation', label: 'Navigation', icon: Link2 },
  { href: '/admin/themes', label: 'Themes', icon: Palette },
  { href: '/admin/users', label: 'Users', icon: UserCog },
  { href: '/admin/audit', label: 'Audit Log', icon: ScrollText },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const token = getToken();
    const u = getUser();
    if (!token) { router.replace('/admin/login'); return; }
    setUser(u);
    setReady(true);
  }, [router]);

  if (!ready) return <div className="flex min-h-screen items-center justify-center text-navy">Loading…</div>;

  async function logout() {
    clearSession();
    router.replace('/admin/login');
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-navy-900 text-slate-300 transition-transform lg:static lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-16 items-center gap-2.5 border-b border-white/10 px-5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white"><Waves className="h-5 w-5" /></span>
          <div>
            <p className="text-sm font-extrabold text-white">IYWAN Admin</p>
            <p className="text-[10px] uppercase tracking-wider text-slate-500">Content Management</p>
          </div>
        </div>
        <nav className="mt-4 flex-1 space-y-0.5 overflow-y-auto px-3 pb-6">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-white/10 hover:text-white">
              <n.icon className="h-4.5 w-4.5 h-[18px] w-[18px]" /> {n.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-white/10 p-4">
          <p className="truncate text-xs text-slate-400">{user?.name}</p>
          <p className="truncate text-[10px] uppercase tracking-wider text-slate-500">{user?.role}</p>
          <button onClick={logout} className="mt-3 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-white/10 hover:text-white">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>
      {open && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
          <button className="rounded-lg p-2 text-slate-600 lg:hidden" onClick={() => setOpen(true)} aria-label="Menu">
            <MenuIcon className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-slate-500 sm:block">IYWAN Website Administration</span>
            <a href="/" target="_blank" className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy hover:bg-slate-50">View Site ↗</a>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
