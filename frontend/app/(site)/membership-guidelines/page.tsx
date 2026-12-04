import PageHero from '@/components/page-hero';

export const metadata = { title: 'Membership Guidelines' };

export default function MembershipGuidelines() {
  return (
    <>
      <PageHero eyebrow="Guidelines" title="Membership Guidelines" sub="How membership in IYWAN community networks works." />
      <section className="bg-white py-16">
        <div className="container-x max-w-3xl space-y-6 text-slate-600 leading-relaxed">
          <h2 className="text-xl font-bold text-navy">Who can join</h2>
          <p>IYWAN community networks welcome farmers, entrepreneurs, suppliers, processors, traders, eateries, professionals, investors and development partners across the aquaculture value chain — with a particular focus on women and youth.</p>
          <h2 className="text-xl font-bold text-navy">Community networks</h2>
          <p>Local networks are owned and managed by their members. They are supported by IYWAN through operational guidelines, standard operating procedures, initial funding, technical support and digital tools.</p>
          <h2 className="text-xl font-bold text-navy">Membership subscriptions</h2>
          <p>Membership subscriptions progressively support network operations, events, member engagement and service delivery. Networks aim to deliver meaningful value so members retain and attract participation.</p>
          <h2 className="text-xl font-bold text-navy">Code of conduct</h2>
          <p>Members commit to honest trade, respect for community norms, sustainable aquaculture practices and inclusive participation.</p>
          <h2 className="text-xl font-bold text-navy">Apply</h2>
          <p>To join, <a href="/contact" className="text-aqua hover:underline">contact your nearest community network</a> or submit an enquiry with "Membership" as the nature of enquiry.</p>
        </div>
      </section>
    </>
  );
}
