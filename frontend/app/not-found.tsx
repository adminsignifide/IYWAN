import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="bg-white py-32 text-center">
      <div className="container-x">
        <p className="text-7xl font-black text-navy/10">404</p>
        <h1 className="mt-4 text-3xl font-bold text-navy">Page not found</h1>
        <p className="mt-3 text-slate-600">The page you are looking for does not exist or has moved.</p>
        <Link href="/" className="btn-primary mt-8">Back to Home</Link>
      </div>
    </section>
  );
}
