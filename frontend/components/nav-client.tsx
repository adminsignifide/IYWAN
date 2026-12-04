'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';

type Item = { label: string; url: string; children?: { label: string; url: string }[] };

export default function NavClient({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  const linkCls = (url: string) =>
    `rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
      pathname === url || (url !== '/' && pathname.startsWith(url)) ? 'text-navy' : 'text-slate-600 hover:text-navy'
    }`;

  return (
    <>
      <nav className="hidden items-center gap-1 xl:flex">
        {items.map((item) =>
          item.children?.length ? (
            <div key={item.label} className="relative" onMouseEnter={() => setDropdown(item.label)} onMouseLeave={() => setDropdown(null)}>
              <button className={`${linkCls(item.url)} inline-flex items-center gap-1`}>
                {item.label} <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {dropdown === item.label && (
                <div className="absolute left-0 top-full w-56 rounded-lg border border-slate-200 bg-white py-2 shadow-lift">
                  {item.children.map((c) => (
                    <Link key={c.label} href={c.url} className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-navy">{c.label}</Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Link key={item.label} href={item.url} className={linkCls(item.url)}>{item.label}</Link>
          )
        )}
        <Link href="/contact" className="btn-accent ml-3 !px-5 !py-2.5">Join Our Network</Link>
      </nav>

      <button className="rounded-lg p-2 text-navy xl:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-16 max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-slate-200 bg-white px-4 py-4 shadow-lift xl:hidden">
          <nav className="flex flex-col gap-1">
            {items.map((item) => (
              <div key={item.label}>
                <Link href={item.url} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">{item.label}</Link>
                {item.children?.map((c) => (
                  <Link key={c.label} href={c.url} onClick={() => setOpen(false)} className="block rounded-md py-2 pl-7 pr-3 text-sm text-slate-500 hover:bg-slate-50">{c.label}</Link>
                ))}
              </div>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-accent mt-3 w-full">Join Our Network</Link>
          </nav>
        </div>
      )}
    </>
  );
}
