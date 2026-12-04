import { notFound } from 'next/navigation';
import { apiGet } from '@/lib/api';
import PageHero from '@/components/page-hero';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await apiGet<{ page: any }>(`/pages/slug/${slug}`);
  if (!data?.page) return {};
  return {
    title: data.page.seoTitle || data.page.title,
    description: data.page.seoDescription || data.page.description,
  };
}

export default async function CmsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const reserved = ['admin', 'api', 'connect', 'about', 'networks', 'team', 'partnerships', 'events', 'impact', 'contact', 'privacy-policy', 'terms-of-use', 'membership-guidelines'];
  if (reserved.includes(slug)) notFound();

  const data = await apiGet<{ page: any }>(`/pages/slug/${slug}`);
  if (!data?.page) notFound();
  const page = data.page;

  return (
    <>
      <PageHero eyebrow="IYWAN" title={page.title} sub={page.description} />
      <section className="bg-white py-16">
        <div className="container-x max-w-3xl">
          {page.content ? (
            <div className="prose prose-slate max-w-none text-slate-600" dangerouslySetInnerHTML={{ __html: String(page.content) }} />
          ) : (
            page.sections?.filter((s: any) => s.enabled).map((s: any) => (
              <div key={s.id} className="mb-10">
                {s.props?.title && <h2 className="text-2xl font-bold text-navy">{s.props.title}</h2>}
                {s.props?.body && <p className="mt-3 leading-relaxed text-slate-600">{s.props.body}</p>}
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
}
