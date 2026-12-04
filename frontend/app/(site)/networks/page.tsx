import { apiGet, getSettings } from '@/lib/api';
import PageHero from '@/components/page-hero';
import SectionHeading from '@/components/section-heading';
import CtaBand from '@/components/cta-band';
import { MapPin, Globe2, Building2 } from 'lucide-react';

export const metadata = { title: 'Our Networks' };
export const revalidate = 60;

export default async function NetworksPage() {
  const [countries, settings] = await Promise.all([
    apiGet<{ countries: any[] }>('/countries'),
    getSettings(),
  ]);
  const journey = settings['networks.journey'] || [];

  return (
    <>
      <PageHero
        eyebrow="Our Networks"
        title="Four countries. Two delivery models. One continental ambition."
        sub="IYWAN's initial geographical footprint spans East, Southern, Central and West Africa, demonstrating different delivery models while developing a scalable approach to continental expansion."
      />

      <section className="bg-white py-20">
        <div className="container-x space-y-8">
          {(countries?.countries || []).map((c: any, i: number) => (
            <div key={c.id} className="card overflow-hidden">
              <div className="grid lg:grid-cols-3">
                <div className={`flex flex-col justify-center p-8 text-white ${i % 2 === 0 ? 'bg-navy' : 'bg-teal-700'}`}>
                  <p className="text-xs font-bold uppercase tracking-widest text-gold">{c.region}</p>
                  <h2 className="mt-2 text-3xl font-extrabold">{c.name}</h2>
                  <p className="mt-2 text-sm font-semibold text-slate-200">{c.classification}</p>
                </div>
                <div className="p-8 lg:col-span-2">
                  <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
                    <span className="flex items-center gap-2 text-slate-600"><Globe2 className="h-4 w-4 text-aqua" /> {c.region}</span>
                    {c.coverage && <span className="flex items-center gap-2 text-slate-600"><MapPin className="h-4 w-4 text-aqua" /> {c.coverage}</span>}
                    {c.representative && <span className="flex items-center gap-2 text-slate-600"><Building2 className="h-4 w-4 text-aqua" /> {c.representative}</span>}
                  </div>
                  <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-navy">Delivery model</p>
                  <p className="mt-2 leading-relaxed text-slate-600">{c.model}</p>
                  {c.description && <p className="mt-3 leading-relaxed text-slate-600">{c.description}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Roadmap" title="Our journey to 2035" />
          <div className="relative mx-auto mt-14 max-w-4xl">
            <div className="absolute left-4 top-0 h-full w-0.5 bg-slate-300 md:left-1/2" />
            <div className="space-y-10">
              {journey.map((j: any, i: number) => (
                <div key={j.year} className={`relative flex flex-col gap-4 md:flex-row md:items-center ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="ml-12 md:ml-0 md:w-1/2 md:px-10">
                    <div className={`card p-6 ${i % 2 === 0 ? 'md:text-right' : ''}`}>
                      <span className="text-sm font-extrabold text-gold">{j.year}</span>
                      <h3 className="mt-1 text-lg font-bold text-navy">{j.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{j.desc}</p>
                    </div>
                  </div>
                  <span className="absolute left-2.5 top-6 h-3 w-3 rounded-full border-2 border-gold bg-white md:left-1/2 md:-translate-x-1/2" />
                  <div className="hidden md:block md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Expand with us" sub="Partner with IYWAN to bring community networks to new countries." />
    </>
  );
}
