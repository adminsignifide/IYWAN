import Link from 'next/link';
import { getNav, getSettings } from '@/lib/api';

export default async function Footer() {
  const footerMenu = await getNav('FOOTER');
  const settings = await getSettings();
  const tagline = settings['site.tagline'] || 'Connecting People. Creating Opportunities. Transforming Aquaculture.';

  const groups = (footerMenu?.items || []).map((g: any) => ({
    label: g.label,
    links: (g.children?.length ? g.children : [g]).map((c: any) => ({ label: c.label, url: c.url })),
  }));

  const fallbackGroups = [
    { label: 'Discover', links: [{ label: 'About Us', url: '/about' }, { label: 'Our Networks', url: '/networks' }, { label: 'Our Team', url: '/team' }, { label: 'Our Impact', url: '/impact' }] },
    { label: 'IYWAN Connect', links: [{ label: 'Overview', url: '/connect' }, { label: 'IYWAN Market', url: '/connect#market' }, { label: 'IYWAN Global Trade', url: '/connect#global-trade' }, { label: 'IYWAN Pro', url: '/connect#pro' }, { label: 'IYWAN Enterprise', url: '/connect#enterprise' }] },
    { label: 'Engage', links: [{ label: 'Become a Member', url: '/contact' }, { label: 'Become a Global Supplier', url: '/contact' }, { label: 'Partnerships', url: '/partnerships' }, { label: 'Events', url: '/events' }, { label: 'Contact Us', url: '/contact' }] },
  ];

  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-lg font-black text-white">I</span>
            <span className="text-lg font-extrabold text-white">IYWAN</span>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
            International Women and Youth in Aquaculture Network
          </p>
          <p className="mt-2 text-sm font-medium text-gold">{tagline}</p>
        </div>
        {(groups.length ? groups : fallbackGroups).map((g: any) => (
          <div key={g.label}>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">{g.label}</h4>
            <ul className="mt-4 space-y-2.5">
              {g.links.map((l: any) => (
                <li key={l.label}>
                  <Link href={l.url} className="text-sm text-slate-400 transition-colors hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs text-slate-500 sm:flex-row">
          <span>Privacy Policy · Terms of Use · Membership Guidelines</span>
          <span>© IYWAN. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
