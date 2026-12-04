export default function PageHero({ eyebrow, title, sub }: { eyebrow?: string; title: string; sub?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,157,196,0.25),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(77,146,33,0.15),transparent_60%)]" />
      <div className="container-x relative py-16 lg:py-24">
        {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.25em] text-aqua">{eyebrow}</p>}
        <h1 className="mt-3 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        {sub && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{sub}</p>}
      </div>
    </section>
  );
}
