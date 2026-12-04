'use client';

import { useState } from 'react';

const NATURES = ['General Enquiry', 'Membership', 'Partnership', 'Global Supplier', 'Professional Services', 'Media & Press', 'Other'];

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', organisation: '', nature: 'General Enquiry', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? 'done' : 'error');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'done') {
    return (
      <div className="rounded-xl border border-green/30 bg-green/5 p-8 text-center">
        <h3 className="text-lg font-bold text-navy">Thank you for reaching out</h3>
        <p className="mt-2 text-sm text-slate-600">Your enquiry has been received. Our team will be in touch shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="name">Name / Organisation</label>
          <input id="name" required className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="label" htmlFor="email">Email address</label>
          <input id="email" type="email" required className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="nature">Nature of enquiry</label>
        <select id="nature" className="input" value={form.nature} onChange={(e) => setForm({ ...form, nature: e.target.value })}>
          {NATURES.map((n) => <option key={n}>{n}</option>)}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="message">Message</label>
        <textarea id="message" required minLength={10} rows={5} className="input" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </div>
      {status === 'error' && <p className="text-sm font-medium text-red-600">Something went wrong. Please try again or email us directly.</p>}
      <button type="submit" disabled={status === 'sending'} className="btn-accent w-full disabled:opacity-60">
        {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
      </button>
    </form>
  );
}
