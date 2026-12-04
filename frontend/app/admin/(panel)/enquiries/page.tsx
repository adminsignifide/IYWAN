'use client';

import { useEffect, useState, useCallback } from 'react';
import { apiFetch } from '@/lib/auth';
import { Search, MailOpen, Trash2, X, Check } from 'lucide-react';

const STATUSES = ['NEW', 'READ', 'IN_PROGRESS', 'CLOSED'];

export default function EnquiriesAdmin() {
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<any>(null);
  const [notes, setNotes] = useState('');

  const load = useCallback(async () => {
    const params = new URLSearchParams({ page: String(page), limit: '15' });
    if (status) params.set('status', status);
    if (search) params.set('search', search);
    const res = await apiFetch(`/enquiries?${params}`);
    const data = await res.json();
    setEnquiries(data.enquiries || []);
    setTotal(data.total || 0);
    setPages(data.pages || 1);
  }, [page, status, search]);

  useEffect(() => { load(); }, [load]);

  async function open(e: any) {
    const res = await apiFetch(`/enquiries/${e.id}`);
    const data = await res.json();
    setSelected(data.enquiry);
    setNotes(data.enquiry.notes || '');
    if (data.enquiry.status === 'NEW') {
      await apiFetch(`/enquiries/${e.id}`, { method: 'PUT', body: JSON.stringify({ status: 'READ' }) });
      load();
    }
  }

  async function updateStatus(s: string) {
    await apiFetch(`/enquiries/${selected.id}`, { method: 'PUT', body: JSON.stringify({ status: s, notes }) });
    setSelected({ ...selected, status: s, notes });
    load();
  }

  async function saveNotes() {
    await apiFetch(`/enquiries/${selected.id}`, { method: 'PUT', body: JSON.stringify({ notes }) });
    setSelected({ ...selected, notes });
  }

  async function remove(e: any) {
    if (!confirm('Delete this enquiry?')) return;
    await apiFetch(`/enquiries/${e.id}`, { method: 'DELETE' });
    if (selected?.id === e.id) setSelected(null);
    load();
  }

  const statusColor: Record<string, string> = {
    NEW: 'bg-aqua/10 text-aqua', READ: 'bg-slate-100 text-slate-600',
    IN_PROGRESS: 'bg-gold/10 text-gold', CLOSED: 'bg-green/10 text-green-700',
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-navy">Contact Enquiries</h1>
          <p className="mt-1 text-sm text-slate-500">{total} total</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input className="input !w-56 !py-2 !pl-9" placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (setPage(1), load())} />
          </div>
          <select className="input !w-40 !py-2" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            <option value="">All statuses</option>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-4 py-3 font-semibold text-navy">From</th>
              <th className="px-4 py-3 font-semibold text-navy">Enquiry</th>
              <th className="px-4 py-3 font-semibold text-navy">Status</th>
              <th className="px-4 py-3 font-semibold text-navy">Date</th>
              <th className="px-4 py-3 text-right font-semibold text-navy">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {enquiries.map((e) => (
              <tr key={e.id} className={`cursor-pointer hover:bg-slate-50 ${e.status === 'NEW' ? 'bg-aqua/5' : ''}`} onClick={() => open(e)}>
                <td className="px-4 py-3">
                  <p className="font-semibold text-navy">{e.name}</p>
                  <p className="text-xs text-slate-500">{e.email}</p>
                </td>
                <td className="max-w-xs px-4 py-3">
                  <p className="truncate text-slate-700">{e.message}</p>
                  {e.nature && <p className="text-xs text-slate-400">{e.nature}</p>}
                </td>
                <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${statusColor[e.status]}`}>{e.status.replace('_', ' ')}</span></td>
                <td className="px-4 py-3 text-xs text-slate-500">{new Date(e.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={(ev) => { ev.stopPropagation(); remove(e); }} className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                </td>
              </tr>
            ))}
            {enquiries.length === 0 && <tr><td colSpan={5} className="px-4 py-10 text-center text-slate-400">No enquiries yet.</td></tr>}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <button key={p} onClick={() => setPage(p)} className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${p === page ? 'bg-navy text-white' : 'bg-white text-navy border border-slate-200'}`}>{p}</button>
          ))}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setSelected(null)}>
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold text-navy">{selected.name}</h2>
                <p className="text-sm text-slate-500">{selected.email}{selected.organisation ? ` · ${selected.organisation}` : ''}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600"><X className="h-5 w-5" /></button>
            </div>
            {selected.nature && <p className="mb-3 inline-block rounded-full bg-navy/5 px-3 py-1 text-xs font-bold text-navy">{selected.nature}</p>}
            <div className="rounded-lg bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">{selected.message}</div>
            <div className="mt-4">
              <label className="label">Status</label>
              <div className="flex flex-wrap gap-2">
                {STATUSES.map((s) => (
                  <button key={s} onClick={() => updateStatus(s)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold ${selected.status === s ? 'bg-navy text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                    {s.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4">
              <label className="label">Internal notes</label>
              <textarea className="input min-h-[80px]" value={notes} onChange={(e) => setNotes(e.target.value)} />
              <button onClick={saveNotes} className="btn-outline mt-2 !py-1.5 !px-4 text-xs"><Check className="h-3.5 w-3.5" /> Save notes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
