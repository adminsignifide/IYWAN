import Link from 'next/link';
import { getSettings } from '@/lib/api';
import PageHero from '@/components/page-hero';
import ContactForm from '@/components/contact-form';
import { MapPin, Mail, Phone } from 'lucide-react';

export const metadata = { title: 'Contact Us' };
export const revalidate = 60;

export default async function ContactPage() {
  const s = await getSettings();
  const locations = s['contact.locations'] || [];

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's build the future of aquaculture together"
        sub="Whether you are an aspiring entrepreneur, established farmer, supplier, professional, investor, government institution or development partner, we invite you to connect with IYWAN."
      />

      <section className="bg-white py-20">
        <div className="container-x grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-navy">Our offices</h2>
            <div className="mt-6 space-y-4">
              {locations.map((l: any) => (
                <div key={l.name} className="card flex items-start gap-4 p-5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-aqua" />
                  <div>
                    <p className="font-bold text-navy">{l.name}</p>
                    <p className="text-sm text-slate-600">{l.detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="card mt-6 p-5 text-sm text-slate-600">
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-aqua" /> info@iywan.org</p>
              <p className="mt-2 flex items-center gap-2"><Phone className="h-4 w-4 text-aqua" /> Contact details available on request</p>
            </div>
            <p className="mt-6 text-sm text-slate-500">
              Looking to join?{' '}
              <Link href="/connect" className="font-semibold text-aqua hover:underline">Explore IYWAN Connect</Link> to see how our digital ecosystem works.
            </p>
          </div>
          <div className="lg:col-span-3">
            <div className="card p-8">
              <h2 className="text-2xl font-bold text-navy">Get in touch</h2>
              <p className="mt-2 text-sm text-slate-600">Complete the form and our team will respond as soon as possible.</p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
