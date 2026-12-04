export default function SectionHeading({ eyebrow, title, sub, align = 'left' }: { eyebrow?: string; title: string; sub?: string; align?: 'left' | 'center' }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title mt-2">{title}</h2>
      {sub && <p className="section-sub mt-4">{sub}</p>}
    </div>
  );
}
