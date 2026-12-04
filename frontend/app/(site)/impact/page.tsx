import { apiGet } from '@/lib/api';
import PageHero from '@/components/page-hero';
import SectionHeading from '@/components/section-heading';
import { TrendingUp } from 'lucide-react';

export const metadata = { title: 'Our Impact' };
export const revalidate = 60;

const categoryColors: Record<string, string> = {
  MEMBERSHIP: 'border-l-aqua', ENTERPRISE: 'border-l-green', TRADE: 'border-l-gold',
  EMPLOYMENT: 'border-l-teal', INVESTMENT: 'border-l-navy', DIGITAL: 'border-l-aqua',
  POLICY: 'border-l-teal', GENERAL: 'border-l-slate-300',
};

export default async function ImpactPage() {
  const data = await apiGet<{ indicators: any[] }>('/impact');
  const indicators = data?.indicators || [];

  return (
    <>
      <PageHero
        eyebrow="Our Impact"
        title="Measuring economic transformation"
        sub="IYWAN is committed to measuring how participation in our ecosystem translates into sustainable economic opportunities for women and youth."
      />

      <section className="bg-white py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Performance framework"
            title="From community to continental results"
            sub="Through community network reporting and IYWAN Connect, we are building a performance management system capturing enterprise, commercial, employment and institutional outcomes."
          />

          {indicators.length === 0 ? (
            <div className="card mt-12 p-10 text-center">
              <TrendingUp className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-4 text-slate-500">
                Impact indicators are being established. Verified results will be published here as data
                becomes available — we do not publish unverified statistics.
              </p>
            </div>
          ) : (
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {indicators.map((ind) => (
                <div key={ind.id} className={`card border-l-4 p-6 ${categoryColors[ind.category] || 'border-l-slate-300'}`}>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{ind.category}</p>
                  <h3 className="mt-2 text-base font-bold text-navy">{ind.name}</h3>
                  {ind.description && <p className="mt-2 text-sm text-slate-600">{ind.description}</p>}
                  {ind.value != null && (
                    <p className="mt-3 text-3xl font-extrabold text-navy">
                      {ind.value}{ind.unit ? ` ${ind.unit}` : ''}
                      {ind.isTarget && <span className="ml-2 align-middle text-xs font-semibold text-gold">target</span>}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="mt-12 rounded-xl border border-gold/40 bg-gold/5 p-6 text-sm leading-relaxed text-slate-600">
            <strong className="text-navy">Data integrity commitment.</strong> IYWAN publishes only verified
            impact data. Figures shown as targets or projections are clearly labelled and do not
            represent achieved results.
          </div>
        </div>
      </section>
    </>
  );
}
