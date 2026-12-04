import { apiGet, getSettings } from '@/lib/api';
import PageHero from '@/components/page-hero';
import SectionHeading from '@/components/section-heading';
import CtaBand from '@/components/cta-band';
import { Landmark, Globe, Building2, Banknote, HeartHandshake, GraduationCap, Cpu, Users } from 'lucide-react';

export const metadata = { title: 'Partnerships' };
export const revalidate = 60;

const icons: Record<string, any> = {
  'Government & Policymakers': Landmark,
  'Regional & Continental Bodies': Globe,
  'Private Sector': Building2,
  'Investors & Financial Institutions': Banknote,
  'Development Partners': HeartHandshake,
  'Education & Research Institutions': GraduationCap,
  'Global Technology Partners': Cpu,
  'Community Network Partners': Users,
};

export default async function PartnershipsPage() {
  const [settings, partners] = await Promise.all([getSettings(), apiGet<{ partners: any[] }>('/partnerships')]);
  const categories = settings['partnerships.categories'] || [];

  const byCategory = (name: string) => (partners?.partners || []).filter((p: any) => p.category === name);

  return (
    <>
      <PageHero
        eyebrow="Partnerships"
        title="Together, we can transform aquaculture"
        sub="IYWAN's partnership model brings together public institutions, private sector organisations, investors, education and research institutions, and development partners to unlock opportunities across the aquaculture value chain."
      />

      <section className="bg-white py-20">
        <div className="container-x space-y-14">
          {categories.map((c: any) => {
            const Icon = icons[c.name] || HandshakeIcon;
            const list = byCategory(c.name);
            return (
              <div key={c.name}>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-navy">{c.name}</h2>
                    <p className="mt-1 text-sm text-slate-600">{c.desc}</p>
                  </div>
                </div>
                {list.length > 0 && (
                  <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {list.map((p: any) => (
                      <div key={p.id} className="card p-5">
                        <h3 className="font-bold text-navy">{p.name}</h3>
                        {p.description && <p className="mt-1 line-clamp-2 text-sm text-slate-600">{p.description}</p>}
                        {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold text-aqua hover:underline">Visit website →</a>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <CtaBand title="Become a Strategic Partner" sub="Connect communities to opportunities, strengthen enterprises and advance Africa's aquaculture economy." primary={{ label: 'Contact IYWAN', href: '/contact' }} />
    </>
  );
}

import { Handshake as HandshakeIcon } from 'lucide-react';
