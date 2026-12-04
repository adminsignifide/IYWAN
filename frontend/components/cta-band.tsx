import Link from 'next/link';

export default function CtaBand({ title, sub, primary = { label: 'Join Our Network', href: '/contact' }, secondary }: {
  title: string; sub?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="bg-gradient-to-br from-navy via-navy-800 to-teal-700 text-white">
      <div className="container-x flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          {sub && <p className="mt-4 text-lg text-slate-200">{sub}</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={primary.href} className="btn bg-green text-white hover:bg-green-700">{primary.label}</Link>
          {secondary && (
            <Link href={secondary.href} className="btn border-2 border-white/40 text-white hover:bg-white/10">{secondary.label}</Link>
          )}
        </div>
      </div>
    </section>
  );
}
