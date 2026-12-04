import { apiGet, mediaUrl } from '@/lib/api';
import PageHero from '@/components/page-hero';
import SectionHeading from '@/components/section-heading';
import CtaBand from '@/components/cta-band';
import { Linkedin, Mail } from 'lucide-react';
import Image from 'next/image';

export const metadata = { title: 'Our Team' };
export const revalidate = 60;

const categories = [
  { key: 'LEADERSHIP', label: 'Founding leadership' },
  { key: 'REGIONAL', label: 'Regional leadership' },
  { key: 'COUNTRY', label: 'Country leadership & representation' },
];

export default async function TeamPage() {
  const data = await apiGet<{ members: any[] }>('/team');
  const members = data?.members || [];

  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title="Meet the people building IYWAN"
        sub="A multidisciplinary team with expertise in institutional leadership, enterprise development, youth coordination, technology, regional networks, digital commerce, marketing and operations."
      />

      <section className="bg-white py-20">
        <div className="container-x space-y-16">
          {categories.map((cat) => {
            const list = members.filter((m) => m.category === cat.key);
            if (!list.length) return null;
            return (
              <div key={cat.key}>
                <SectionHeading eyebrow={cat.key === 'LEADERSHIP' ? 'Founding leadership' : undefined} title={cat.label} />
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {list.map((m) => (
                    <div key={m.id} className="card overflow-hidden transition-shadow hover:shadow-lift">
                      <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-navy to-teal-700">
                        {m.photo?.url ? (
                          <Image src={mediaUrl(m.photo.url)!} alt={m.name} fill className="object-cover" unoptimized />
                        ) : (
                          <span className="text-5xl font-black text-white/80">{m.name.split(' ').map((w: string) => w[0]).join('').slice(0, 2)}</span>
                        )}
                      </div>
                      <div className="p-5">
                        <h3 className="text-lg font-bold text-navy">{m.name}</h3>
                        <p className="mt-1 text-sm font-medium text-teal">{m.title}</p>
                        {m.bio && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">{m.bio}</p>}
                        <div className="mt-4 flex gap-3">
                          {m.linkedinUrl && (
                            <a href={m.linkedinUrl} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-aqua" aria-label="LinkedIn">
                              <Linkedin className="h-5 w-5" />
                            </a>
                          )}
                          {m.email && (
                            <a href={`mailto:${m.email}`} className="text-slate-400 hover:text-aqua" aria-label="Email">
                              <Mail className="h-5 w-5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          {members.length === 0 && (
            <p className="text-center text-slate-500">Team profiles will be published soon.</p>
          )}
        </div>
      </section>

      <CtaBand title="Work with our team" sub="Explore partnership and employment opportunities across the IYWAN ecosystem." secondary={{ label: 'View Partnerships', href: '/partnerships' }} />
    </>
  );
}
