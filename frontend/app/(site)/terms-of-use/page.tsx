import PageHero from '@/components/page-hero';

export const metadata = { title: 'Terms of Use' };

export default function TermsOfUse() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Use" sub="The terms governing use of the IYWAN website." />
      <section className="bg-white py-16">
        <div className="container-x max-w-3xl space-y-6 text-slate-600 leading-relaxed">
          <p><strong className="text-navy">Last updated:</strong> December 2026</p>
          <h2 className="text-xl font-bold text-navy">Acceptance</h2>
          <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>
          <h2 className="text-xl font-bold text-navy">Content</h2>
          <p>Content on this website is provided for general information about IYWAN and its programmes. It does not constitute professional, financial or legal advice.</p>
          <h2 className="text-xl font-bold text-navy">Intellectual property</h2>
          <p>The IYWAN name, logo and website content are the property of the International Women and Youth in Aquaculture Network. You may not reproduce them without permission.</p>
          <h2 className="text-xl font-bold text-navy">External links</h2>
          <p>This site may link to third-party websites. We are not responsible for their content or practices.</p>
          <h2 className="text-xl font-bold text-navy">Accuracy</h2>
          <p>We aim to keep information accurate and up to date but make no warranties. Planned events, figures and programmes may change.</p>
          <h2 className="text-xl font-bold text-navy">Liability</h2>
          <p>To the maximum extent permitted by law, IYWAN is not liable for damages arising from use of this website.</p>
        </div>
      </section>
    </>
  );
}
