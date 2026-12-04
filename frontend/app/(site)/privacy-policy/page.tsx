import PageHero from '@/components/page-hero';

export const metadata = { title: 'Privacy Policy' };

export default function PrivacyPolicy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" sub="How IYWAN collects, uses and protects personal information." />
      <section className="bg-white py-16">
        <div className="container-x max-w-3xl space-y-6 text-slate-600 leading-relaxed">
          <p><strong className="text-navy">Last updated:</strong> December 2026</p>
          <p>IYWAN ("we", "us") respects your privacy. This policy explains what information we collect through this website and how we use it.</p>
          <h2 className="text-xl font-bold text-navy">Information we collect</h2>
          <p>When you submit an enquiry form we collect your name, email address, organisation (if provided), nature of enquiry and message. We also collect standard technical data such as IP address for security and abuse prevention.</p>
          <h2 className="text-xl font-bold text-navy">How we use it</h2>
          <p>We use your information solely to respond to your enquiry, manage memberships and partnerships, and improve our services. We do not sell personal data.</p>
          <h2 className="text-xl font-bold text-navy">Data retention & security</h2>
          <p>Enquiry data is stored securely and retained only as long as needed to fulfil your request. Administrative access is restricted to authorised personnel.</p>
          <h2 className="text-xl font-bold text-navy">Your rights</h2>
          <p>You may request access to, correction of, or deletion of your personal data by contacting us.</p>
          <h2 className="text-xl font-bold text-navy">Contact</h2>
          <p>Privacy questions: use the <a href="/contact" className="text-aqua hover:underline">contact form</a>.</p>
        </div>
      </section>
    </>
  );
}
