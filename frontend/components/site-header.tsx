import Link from 'next/link';
import { getNav } from '@/lib/api';
import NavClient from './nav-client';

export default async function Header() {
  const menu = await getNav('HEADER');
  const items = (menu?.items || []).map((i: any) => ({
    label: i.label,
    url: i.url,
    children: (i.children || []).map((c: any) => ({ label: c.label, url: c.url })),
  }));

  // Fallback if CMS nav unavailable
  const fallback = [
    { label: 'Home', url: '/' }, { label: 'About Us', url: '/about' }, { label: 'Our Networks', url: '/networks' },
    { label: 'Our Team', url: '/team' }, { label: 'Partnerships', url: '/partnerships' }, { label: 'Events', url: '/events' },
    { label: 'Our Impact', url: '/impact' }, { label: 'Contact', url: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-lg font-black text-white">I</span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-navy">IYWAN</span>
            <span className="hidden text-[10px] font-medium uppercase tracking-wider text-slate-500 sm:block">Women & Youth in Aquaculture</span>
          </span>
        </Link>
        <NavClient items={items.length ? items : fallback} />
      </div>
    </header>
  );
}
