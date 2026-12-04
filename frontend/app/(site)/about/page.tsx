import Link from 'next/link';
import { ArrowRight, Target, Layers } from 'lucide-react';
import { getSettings } from '@/lib/api';
import PageHero from '@/components/page-hero';
import SectionHeading from '@/components/section-heading';
import CtaBand from '@/components/cta-band';

export const metadata = { title: 'About Us' };
export const revalidate = 60;

export default async function AboutPage() {
  const s = await getSettings();
  const objectives = s['about.objectives'] || [];
  const model = s['about.model'] || [];
  const steps = s['about.networkSteps'] || [];

  return (
    <>
      <PageHero eyebrow="About Us" title="Our vision and mission" sub="Building an inclusive and globally connected aquaculture economy." />

      <section className="bg-white py-16">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="card border-t-4 border-t-gold p-8">
            <div className="flex items-center gap-3">
              <Target className="h-6 w-6 text-gold" />
              <h2 className="text-2xl font-bold text-navy">Our Vision</h2>
            </div>
            <p className="mt-4 leading-relaxed text-slate-600">{s['about.vision']}</p>
          </div>
          <div className="card border-t-4 border-t-aqua p-8">
            <div className="flex items-center gap-3">
              <Layers className="h-6 w-6 text-aqua" />
              <h2 className="text-2xl font-bold text-navy">Our Mission</h2>
            </div>
            <p className="mt-4 leading-relaxed text-slate-600">{s['about.mission']}</p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Who we are" title="Women and youth should own the future of aquaculture" />
          <div className="mt-8 max-w-4xl space-y-4 text-lg leading-relaxed text-slate-600">
            <p>
              IYWAN was founded on the belief that women and young people should not simply participate
              in aquaculture. They should own enterprises, create employment, lead innovation and shape
              the future of the industry.
            </p>
            <p>
              We recognise that sustainable transformation requires more than individual interventions.
              It requires an ecosystem that connects communities to institutions, enterprises to markets,
              talent to opportunities and businesses to investment.
            </p>
            <p>
              Our approach combines locally owned networks, strategic institutional partnerships and
              integrated digital solutions to build commercially viable, financially sustainable and
              inclusive aquaculture economies.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Strategic objectives" title="Six pillars for transformation" />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {objectives.map((o: any, i: number) => (
              <div key={o.title} className="card p-6">
                <span className="text-xs font-bold uppercase tracking-widest text-gold">Pillar {String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-lg font-bold text-navy">{o.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Four-tier model */}
      <section className="bg-navy py-20 text-white">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="How we work"
            title="Locally owned. Nationally connected. Regionally integrated. Globally positioned."
            sub="A four-tier partnership model connecting community-level economic actors to institutional, commercial and investment opportunities."
          />
          <div className="mt-14 space-y-0">
            {model.map((m: any, i: number) => (
              <div key={m.title} className="relative flex gap-6 border-l-2 border-white/20 pb-10 pl-8 last:pb-0">
                <span className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-gold bg-navy" />
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-aqua">{m.level}</p>
                  <h3 className="mt-1 text-xl font-bold">{m.title}</h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">{m.desc}</p>
                </div>
                <span className="hidden text-5xl font-black text-white/10 lg:block">{String(i + 1).padStart(2, '0')}</span>
              </div>
            ))}
          </div>
          <p className="mt-10 rounded-xl border border-white/10 bg-white/5 p-5 text-sm text-slate-300">
            <strong className="text-white">Powered by IYWAN Connect.</strong> One integrated digital
            infrastructure connecting communities, institutions, enterprises and global opportunities.
          </p>
        </div>
      </section>

      {/* Network sustainability */}
      <section className="bg-white py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Building sustainable community networks" title="Our commitment is to build capacity, not dependency." />
            <p className="mt-6 leading-relaxed text-slate-600">
              IYWAN provides catalytic financial and technical support to local network partners,
              enabling them to acquire members, deliver relevant services and progressively finance
              their own operations.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Membership subscriptions will progressively support community network operations, events,
              member engagement and service delivery. By delivering meaningful value to farmers,
              suppliers, professionals and enterprises, local networks can retain members, attract new
              participants and become financially sustainable.
            </p>
            <Link href="/networks" className="btn-primary mt-8">Explore Our Networks <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <ol className="space-y-4">
            {steps.map((step: string, i: number) => (
              <li key={i} className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">{i + 1}</span>
                <p className="pt-1.5 text-sm font-medium leading-relaxed text-slate-700">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title="Join a movement transforming aquaculture" sub="Connect with women and youth entrepreneurs building Africa's aquaculture future." />
    </>
  );
}
