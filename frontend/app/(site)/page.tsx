import Link from 'next/link';
import {
  ArrowRight, Users, Handshake, Globe2, LineChart, Fish, Sprout, Package,
  Store, ChefHat, Cpu, CalendarDays, MapPin, ChevronRight,
} from 'lucide-react';
import { apiGet, getSettings } from '@/lib/api';
import SectionHeading from '@/components/section-heading';
import CtaBand from '@/components/cta-band';
import StatCounter from '@/components/stat-counter';
import PageHero from '@/components/page-hero';

export const revalidate = 60;

const valueChainIcons = [Fish, Sprout, Package, Store, ChefHat, Cpu];

export default async function HomePage() {
  const [settings, countries, events, partners] = await Promise.all([
    getSettings(),
    apiGet<{ countries: any[] }>('/countries'),
    apiGet<{ events: any[] }>('/events/featured'),
    apiGet<{ partners: any[] }>('/partnerships'),
  ]);

  const stats = settings['home.stats'] || [];
  const valueChain = settings['home.valueChain'] || [];
  const solutions = settings['connect.solutions'] || [];
  const objectives = settings['about.objectives'] || [];
  const journey = settings['networks.journey'] || [];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,157,196,0.3),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(77,146,33,0.2),transparent_60%)]" />
        <div className="container-x relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              {settings['site.hero.eyebrow'] || 'FROM PRODUCTION TO PLATE. FROM COMMUNITY TO CONTINENT.'}
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {settings['site.hero.title'] || "Transforming Africa's Aquaculture Future"}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              {settings['site.hero.subtitle'] || 'Empowering women. Enabling youth. Connecting enterprises. Unlocking global opportunities.'}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn bg-green text-white hover:bg-green-700">Join Our Network</Link>
              <Link href="/connect" className="btn border-2 border-white/40 text-white hover:bg-white/10">
                Explore IYWAN Connect <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Users, label: 'Women & Youth', desc: 'At the centre of every enterprise' },
                  { icon: Handshake, label: 'Partnerships', desc: 'Community to continental' },
                  { icon: Globe2, label: 'Global Trade', desc: 'Connected to world markets' },
                  { icon: LineChart, label: 'Investment Ready', desc: 'Credible enterprise records' },
                ].map((f) => (
                  <div key={f.label} className="rounded-xl bg-white/5 p-5">
                    <f.icon className="h-7 w-7 text-aqua" />
                    <p className="mt-3 text-sm font-bold text-white">{f.label}</p>
                    <p className="mt-1 text-xs text-slate-400">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-white py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="An inclusive, globally connected aquaculture economy"
            />
            <p className="mt-6 leading-relaxed text-slate-600">
              The International Women and Youth in Aquaculture Network (IYWAN) is a partnership-driven,
              digitally enabled network committed to transforming the participation of women and youth
              across the aquaculture value chain.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              We connect farmers, entrepreneurs, suppliers, professionals, commercial enterprises,
              investors, governments, education and research institutions, and development partners to
              create sustainable economic opportunities.
            </p>
            <Link href="/about" className="btn-outline mt-8">About IYWAN <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {stats.map((s: any) => (
              <div key={s.label} className="card flex flex-col justify-center p-6 text-center">
                <span className="text-4xl font-extrabold text-navy"><StatCounter value={s.value} /></span>
                <span className="mt-2 text-sm font-medium text-slate-600">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value chain */}
      <section className="bg-slate-50 py-20">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="One industry. Endless opportunities."
            title="Aquaculture is an interconnected economy"
            sub="Opportunities across production, trade, technology, services, employment and investment."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {valueChain.map((v: any, i: number) => {
              const Icon = valueChainIcons[i % valueChainIcons.length];
              return (
                <div key={v.name} className="card group p-6 transition-shadow hover:shadow-lift">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy/5 text-navy transition-colors group-hover:bg-navy group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-navy">{v.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* IYWAN Connect */}
      <section className="bg-white py-20">
        <div className="container-x">
          <div className="grid items-start gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <SectionHeading
                eyebrow="IYWAN Connect"
                title="Your gateway to the global aquaculture economy"
                sub="Four integrated digital solutions designed to help individuals and enterprises connect, trade, work, manage and grow."
              />
              <Link href="/connect" className="btn-primary mt-8">Discover IYWAN Connect <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-3">
              {solutions.map((s: any) => (
                <Link key={s.id} href={`/connect#${s.id}`} className="card group p-6 transition-all hover:-translate-y-1 hover:shadow-lift">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal">{s.name}</p>
                  <h3 className="mt-2 text-xl font-bold text-navy">{s.tagline}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{s.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-aqua group-hover:gap-2 transition-all">
                    Learn more <ChevronRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Strategic objectives */}
      <section className="bg-navy py-20 text-white">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Strategic objectives"
            title="Six pillars for transformation"
            sub="A comprehensive approach to building commercially viable, financially sustainable and inclusive aquaculture economies."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {objectives.map((o: any, i: number) => (
              <div key={o.title} className="rounded-xl border border-white/10 bg-white/5 p-6">
                <span className="text-xs font-bold uppercase tracking-widest text-gold">Pillar {String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-lg font-bold">{o.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Networks */}
      <section className="bg-white py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Our networks"
              title="Four countries. One continental ambition."
              sub="IYWAN's initial footprint spans East, Southern, Central and West Africa."
            />
            <Link href="/networks" className="btn-outline shrink-0">Explore Networks</Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(countries?.countries || []).map((c: any) => (
              <Link key={c.id} href="/networks" className="card group p-6 transition-all hover:-translate-y-1 hover:shadow-lift">
                <p className="text-xs font-bold uppercase tracking-wider text-aqua">{c.region}</p>
                <h3 className="mt-2 text-xl font-bold text-navy">{c.name}</h3>
                <p className="mt-1 text-sm font-medium text-teal">{c.classification}</p>
                {c.coverage && (
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5" /> {c.coverage}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="bg-slate-50 py-20">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Our journey to 2035" title="From activation to continental scale" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((j: any) => (
              <div key={j.year} className="relative rounded-xl border border-slate-200 bg-white p-6">
                <span className="text-2xl font-extrabold text-gold">{j.year}</span>
                <h3 className="mt-2 text-lg font-bold text-navy">{j.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{j.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      {(events?.events?.length ?? 0) > 0 && (
        <section className="bg-white py-20">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Events & convenings" title="Bringing the ecosystem together" />
              <Link href="/events" className="btn-outline shrink-0">All Events</Link>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {events!.events.slice(0, 3).map((e: any) => (
                <div key={e.id} className="card overflow-hidden">
                  <div className="bg-gradient-to-br from-navy to-teal-700 p-6 text-white">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                      <CalendarDays className="h-4 w-4" /> {e.type}
                    </div>
                    <h3 className="mt-3 text-lg font-bold leading-snug">{e.title}</h3>
                  </div>
                  <div className="p-6">
                    {e.location && <p className="flex items-center gap-2 text-sm text-slate-500"><MapPin className="h-4 w-4" /> {e.location}</p>}
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">{e.description}</p>
                    {e.registrationUrl && <a href={e.registrationUrl} className="mt-4 inline-block text-sm font-semibold text-aqua hover:underline">Register →</a>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Partners strip */}
      <section className="border-y border-slate-200 bg-slate-50 py-12">
        <div className="container-x">
          <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-slate-500">Trusted partnerships across the value chain</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {(partners?.partners || []).slice(0, 8).map((p: any) => (
              <span key={p.id} className="text-sm font-semibold text-slate-500">{p.name}</span>
            ))}
            {(partners?.partners?.length ?? 0) === 0 && (
              <span className="text-sm text-slate-400">Partnerships are being formalised — <Link href="/partnerships" className="text-aqua hover:underline">learn more</Link>.</span>
            )}
          </div>
        </div>
      </section>

      <CtaBand
        title="Connect. Trade. Work. Manage. Grow."
        sub="Whether you are a farmer, trader, professional, entrepreneur or global partner — there is a place for you in IYWAN."
        primary={{ label: 'Join IYWAN Connect', href: '/connect' }}
        secondary={{ label: 'Become a Member', href: '/contact' }}
      />
    </>
  );
}
