import Link from 'next/link';
import { apiGet, getSettings } from '@/lib/api';
import PageHero from '@/components/page-hero';
import SectionHeading from '@/components/section-heading';
import CtaBand from '@/components/cta-band';
import {
  ShoppingBasket, Globe2, Briefcase, LayoutDashboard, ArrowRight,
  CheckCircle2, Users, Store, ArrowLeftRight,
} from 'lucide-react';

export const metadata = { title: 'IYWAN Connect' };
export const revalidate = 60;

const solutionMeta: Record<string, { icon: any; anchor: string; benefits: string[] }> = {
  market: {
    icon: ShoppingBasket, anchor: 'market',
    benefits: ['Digital storefronts for local fish businesses', 'Product visibility and direct customer engagement', 'Local sourcing and commercial transactions', 'Digital sales records'],
  },
  'global-trade': {
    icon: Globe2, anchor: 'global-trade',
    benefits: ['Access African aquaculture markets', 'Showcase products and innovations', 'Identify distributors and commercial partners', 'Supplier demonstrations, exhibitions and trade events'],
  },
  pro: {
    icon: Briefcase, anchor: 'pro',
    benefits: ['Employment, freelance and internship opportunities', 'Technical, engineering and business services', 'University-industry collaboration', 'Career development pathways'],
  },
  enterprise: {
    icon: LayoutDashboard, anchor: 'enterprise',
    benefits: ['Production, inventory and financial management', 'Sales, invoicing and HR tools', 'Smart aquaculture and IoT integration', 'Credible records for investment readiness'],
  },
};

const extra: Record<string, { categories: string[]; audiences: { who: string; gains: string[] }[] }> = {
  market: {
    categories: ['Fresh fish', 'Smoked & dried fish', 'Processed products', 'Ready-to-eat meals', 'Fish retailers', 'Eateries'],
    audiences: [
      { who: 'For sellers', gains: ['Digital storefront', 'Reach local customers', 'Manage listings and sales'] },
      { who: 'For buyers', gains: ['Source locally', 'Compare products', 'Support community enterprises'] },
    ],
  },
  'global-trade': {
    categories: ['Feed & nutrition', 'Hatchery supplies', 'Pumps & aerators', 'Farm infrastructure', 'Smart aquaculture', 'Processing equipment', 'Cold-chain solutions', 'Renewable energy', 'Production systems'],
    audiences: [
      { who: 'For international suppliers', gains: ['Access African markets', 'Showcase innovations', 'Find distributors', 'Build long-term relationships'] },
      { who: 'For African enterprises', gains: ['Discover competitive suppliers', 'Access new technologies', 'Explore collective procurement', 'Connect with after-sales support'] },
    ],
  },
  pro: {
    categories: ['Technical & production services', 'Engineering & infrastructure', 'Business & professional services', 'Technology & digital services', 'Research & education', 'Jobs & career opportunities'],
    audiences: [{ who: 'For everyone', gains: ['Find expertise', 'Build careers', 'Strengthen enterprises', 'Bridge education to industry'] }],
  },
  enterprise: {
    categories: ['Production management', 'Inventory & procurement', 'Financial management', 'Sales & invoicing', 'Human resources', 'Smart aquaculture', 'Business intelligence', 'Investment readiness'],
    audiences: [{ who: 'For enterprises', gains: ['Manage smarter', 'Grow stronger', 'Build performance history', 'Prepare for investment'] }],
  },
};

export default async function ConnectPage() {
  const s = await getSettings();
  const solutions = s['connect.solutions'] || [];

  return (
    <>
      <PageHero
        eyebrow="IYWAN Connect"
        title="Connecting Africa's aquaculture economy to the world"
        sub="One ecosystem. Four integrated solutions. Unlimited potential. IYWAN Connect is the digital backbone of the IYWAN ecosystem — bringing the entire value chain into one connected commercial environment."
      />

      {/* Ecosystem diagram */}
      <section className="border-b border-slate-200 bg-slate-50 py-14">
        <div className="container-x">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 text-center">
            <div className="rounded-xl bg-navy px-8 py-4 text-white">
              <p className="text-lg font-extrabold tracking-wide">IYWAN CONNECT</p>
              <p className="text-xs text-slate-300">Integrated membership & enterprise infrastructure</p>
            </div>
            <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: Store, label: 'Community Networks', sub: 'Locally owned & sustainable' },
                { icon: ArrowLeftRight, label: 'Regional & National', sub: 'Governments & institutions' },
                { icon: Globe2, label: 'Global Partners', sub: 'Suppliers, investors, tech' },
                { icon: Users, label: 'Members', sub: 'Farmers to enterprises' },
              ].map((n) => (
                <div key={n.label} className="rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <n.icon className="mx-auto h-6 w-6 text-teal" />
                  <p className="mt-2 text-sm font-bold text-navy">{n.label}</p>
                  <p className="text-xs text-slate-500">{n.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solutions */}
      {solutions.map((sol: any, idx: number) => {
        const meta = solutionMeta[sol.id] || { icon: LayoutDashboard, anchor: sol.id, benefits: [] };
        const Icon = meta.icon;
        const ex = extra[sol.id] || { categories: [], audiences: [] };
        const flip = idx % 2 === 1;
        return (
          <section key={sol.id} id={meta.anchor} className={`scroll-mt-24 py-20 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
            <div className="container-x grid items-start gap-12 lg:grid-cols-2">
              <div className={flip ? 'lg:order-2' : ''}>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-aqua">0{idx + 1} — {sol.name}</span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{sol.tagline}</h2>
                <p className="mt-5 text-lg leading-relaxed text-slate-600">{sol.description}</p>
                <ul className="mt-6 space-y-3">
                  {meta.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green" /> {b}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn-primary mt-8">
                  {sol.cta || 'Learn more'} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className={flip ? 'lg:order-1' : ''}>
                <div className="card overflow-hidden">
                  <div className="flex items-center gap-4 bg-navy p-6 text-white">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10">
                      <Icon className="h-7 w-7 text-aqua" />
                    </div>
                    <div>
                      <p className="font-extrabold">{sol.name}</p>
                      <p className="text-xs text-slate-300">{sol.tagline}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    {ex.categories.length > 0 && (
                      <>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">What you'll find</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {ex.categories.map((c) => (
                            <span key={c} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700">{c}</span>
                          ))}
                        </div>
                      </>
                    )}
                    <div className="mt-6 space-y-4">
                      {ex.audiences.map((a) => (
                        <div key={a.who} className="rounded-lg border border-slate-200 p-4">
                          <p className="text-sm font-bold text-navy">{a.who}</p>
                          <ul className="mt-2 space-y-1">
                            {a.gains.map((g) => (
                              <li key={g} className="flex items-center gap-2 text-sm text-slate-600">
                                <ArrowRight className="h-3.5 w-3.5 text-aqua" /> {g}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Integration */}
      <section className="bg-navy py-20 text-white">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="The power of integration"
            title="One member. One connected ecosystem. Multiple opportunities."
            sub="Community networks, IYWAN Connect, and the four digital solutions work together — from a woman fish trader in a local community to an international equipment manufacturer."
          />
          <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: 'Connect', desc: 'Register through your community network and create a digital profile.' },
              { step: 'Source', desc: 'Discover products, services and expertise from local and global partners.' },
              { step: 'Manage', desc: 'Track production, sales and performance with IYWAN Enterprise.' },
              { step: 'Grow', desc: 'Use credible records to engage financiers, investors and partners.' },
            ].map((s, i) => (
              <div key={s.step} className="rounded-xl border border-white/10 bg-white/5 p-6 text-center">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-gold text-sm font-black text-navy">{i + 1}</span>
                <h3 className="mt-3 font-bold">{s.step}</h3>
                <p className="mt-2 text-sm text-slate-300">{s.desc}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-slate-400">
            IYWAN Connect solutions are being progressively rolled out. Register your interest to be
            notified as each platform becomes available.
          </p>
        </div>
      </section>

      <CtaBand
        title="Your next opportunity starts here"
        sub="Become a member, register as a seller, supplier or professional — or partner with us strategically."
        primary={{ label: 'Join IYWAN Connect', href: '/contact' }}
        secondary={{ label: 'Our Networks', href: '/networks' }}
      />
    </>
  );
}
