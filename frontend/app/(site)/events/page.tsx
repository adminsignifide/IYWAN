import Link from 'next/link';
import { apiGet, getSettings } from '@/lib/api';
import PageHero from '@/components/page-hero';
import SectionHeading from '@/components/section-heading';
import { CalendarDays, MapPin, ArrowRight } from 'lucide-react';

export const metadata = { title: 'Events & Convenings' };
export const revalidate = 60;

const statusStyles: Record<string, string> = {
  PLANNED: 'bg-gold/10 text-gold',
  UPCOMING: 'bg-aqua/10 text-aqua',
  ONGOING: 'bg-green/10 text-green-700',
  COMPLETED: 'bg-slate-100 text-slate-500',
  CANCELLED: 'bg-red-50 text-red-600',
};

export default async function EventsPage() {
  const [events, settings] = await Promise.all([
    apiGet<{ events: any[] }>('/events'),
    getSettings(),
  ]);
  const types = settings['events.types'] || [];
  const list = events?.events || [];
  const featured = list.find((e) => e.isFeatured);
  const others = list.filter((e) => e.id !== featured?.id);

  return (
    <>
      <PageHero
        eyebrow="Events & Convenings"
        title="Bringing the global aquaculture ecosystem together"
        sub="Knowledge exchange, commercial networking, investment, innovation, policy dialogue and strategic collaboration — physical engagements complementing IYWAN Connect."
      />

      {featured && (
        <section className="bg-white py-16">
          <div className="container-x">
            <div className="overflow-hidden rounded-2xl bg-navy text-white shadow-lift">
              <div className="grid lg:grid-cols-2">
                <div className="p-10 lg:p-14">
                  <span className="inline-flex items-center gap-2 rounded-full bg-gold/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gold">
                    <CalendarDays className="h-3.5 w-3.5" /> Planned flagship event
                  </span>
                  <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">{featured.title}</h2>
                  <p className="mt-5 leading-relaxed text-slate-300">{featured.description}</p>
                  <p className="mt-4 flex items-center gap-2 text-sm text-slate-400"><MapPin className="h-4 w-4" /> {featured.location}</p>
                  <p className="mt-6 text-sm font-semibold text-gold">Dates and venue to be announced.</p>
                </div>
                <div className="relative min-h-[280px] bg-gradient-to-br from-aqua/30 to-green/20 lg:min-h-full">
                  <div className="absolute inset-0 flex items-center justify-center p-10 text-center">
                    <div>
                      <p className="text-6xl font-black text-white/90">2028</p>
                      <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-slate-300">International Aquaculture Summit</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="bg-slate-50 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Event formats" title="How we convene" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {types.map((t: any) => (
              <div key={t.name} className="card p-6">
                <CalendarDays className="h-6 w-6 text-teal" />
                <h3 className="mt-3 font-bold text-navy">{t.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Upcoming" title="Events & convenings" />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {others.map((e: any) => (
              <div key={e.id} className="card flex flex-col overflow-hidden">
                <div className="flex-1 p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-teal">{e.type}</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyles[e.status] || 'bg-slate-100 text-slate-500'}`}>{e.status}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-navy">{e.title}</h3>
                  {e.date && <p className="mt-2 text-sm text-slate-500">{new Date(e.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>}
                  {e.location && <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500"><MapPin className="h-3.5 w-3.5" /> {e.location}</p>}
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">{e.description}</p>
                </div>
                {e.registrationUrl && (
                  <div className="border-t border-slate-100 px-6 py-4">
                    <a href={e.registrationUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-aqua hover:underline">
                      Register <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-center text-white">
        <div className="container-x">
          <h2 className="text-2xl font-bold sm:text-3xl">Host an IYWAN event in your community</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">Partner with us to convene farmers, enterprises, investors and institutions.</p>
          <Link href="/contact" className="btn bg-gold mt-6 text-navy hover:bg-gold-600">Get in Touch</Link>
        </div>
      </section>
    </>
  );
}
