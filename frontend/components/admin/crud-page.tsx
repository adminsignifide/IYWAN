'use client';

import { useEffect, useState, useCallback } from 'react';
import { apiFetch } from '@/lib/auth';
import { Plus, Pencil, Trash2, Search, X } from 'lucide-react';

type Field = {
  name: string;
  label: string;
  type?: 'text' | 'textarea' | 'number' | 'select' | 'checkbox' | 'email' | 'url' | 'date' | 'password';
  options?: { value: string; label: string }[];
  required?: boolean;
  placeholder?: string;
};

type Column = { key: string; label: string; render?: (row: any) => React.ReactNode };

export default function CrudPage({
  title, endpoint, columns, fields, idKey = 'id', createLabel = 'Add New', searchKeys = [],
}: {
  title: string;
  endpoint: string;
  columns: Column[];
  fields: Field[];
  idKey?: string;
  createLabel?: string;
  searchKeys?: string[];
}) {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState<null | 'create' | any>(null);
  const [form, setForm] = useState<Record<string, any>>({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    const res = await apiFetch(endpoint);
    const data = await res.json().catch(() => ({}));
    const key = Object.keys(data)[0];
    setRows(Array.isArray(data[key]) ? data[key] : []);
    setLoading(false);
  }, [endpoint]);

  useEffect(() => { load(); }, [load]);

  function openCreate() {
    const init: Record<string, any> = {};
    fields.forEach((f) => { init[f.name] = f.type === 'checkbox' ? false : ''; });
    setForm(init);
    setModal('create');
    setError('');
  }

  function openEdit(row: any) {
    const init: Record<string, any> = {};
    fields.forEach((f) => { init[f.name] = row[f.name] ?? (f.type === 'checkbox' ? false : ''); });
    setForm(init);
    setModal(row);
    setError('');
  }

  async function save() {
    setSaving(true);
    setError('');
    const payload: Record<string, any> = {};
    fields.forEach((f) => {
      let v = form[f.name];
      if (f.type === 'number' && v !== '' && v != null) v = Number(v);
      if (v === '') v = undefined;
      payload[f.name] = v;
    });
    const isEdit = modal !== 'create';
    const res = await apiFetch(isEdit ? `${endpoint}/${modal[idKey]}` : endpoint, {
      method: isEdit ? 'PUT' : 'POST',
      body: JSON.stringify(payload),
    });
    setSaving(false);
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      setError(d.error || 'Save failed');
      return;
    }
    setModal(null);
    load();
  }

  async function remove(row: any) {
    if (!confirm(`Delete "${row.title || row.name || row.label || row[idKey]}"?`)) return;
    await apiFetch(`${endpoint}/${row[idKey]}`, { method: 'DELETE' });
    load();
  }

  const filtered = search
    ? rows.filter((r) => searchKeys.some((k) => String(r[k] ?? '').toLowerCase().includes(search.toLowerCase())))
    : rows;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-navy">{title}</h1>
          <p className="mt-1 text-sm text-slate-500">{rows.length} record{rows.length === 1 ? '' : 's'}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input className="input !w-56 !py-2 !pl-9" placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <button onClick={openCreate} className="btn-primary !px-4 !py-2"><Plus className="h-4 w-4" /> {createLabel}</button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50">
              <tr>{columns.map((c) => <th key={c.key} className="px-4 py-3 font-semibold text-navy">{c.label}</th>)}
                <th className="px-4 py-3 text-right font-semibold text-navy">Actions</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={columns.length + 1} className="px-4 py-10 text-center text-slate-400">Loading…</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={columns.length + 1} className="px-4 py-10 text-center text-slate-400">No records found.</td></tr>
              ) : filtered.map((row) => (
                <tr key={row[idKey]} className="hover:bg-slate-50">
                  {columns.map((c) => <td key={c.key} className="px-4 py-3 text-slate-700">{c.render ? c.render(row) : row[c.key]}</td>)}
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(row)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy" title="Edit"><Pencil className="h-4 w-4" /></button>
                      <button onClick={() => remove(row)} className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600" title="Delete"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setModal(null)}>
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-lift" onClick={(e) => e.stopPropagation()}>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-navy">{modal === 'create' ? createLabel : 'Edit'}</h2>
              <button onClick={() => setModal(null)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"><X className="h-5 w-5" /></button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.map((f) => (
                <div key={f.name} className={f.type === 'textarea' ? 'sm:col-span-2' : ''}>
                  <label className="label">{f.label}{f.required && ' *'}</label>
                  {f.type === 'textarea' ? (
                    <textarea className="input min-h-[100px]" value={form[f.name] ?? ''} placeholder={f.placeholder}
                      onChange={(e) => setForm({ ...form, [f.name]: e.target.value })} />
                  ) : f.type === 'select' ? (
                    <select className="input" value={form[f.name] ?? ''} onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}>
                      <option value="">Select…</option>
                      {f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  ) : f.type === 'checkbox' ? (
                    <label className="flex items-center gap-2 text-sm text-slate-700">
                      <input type="checkbox" className="h-4 w-4 rounded border-slate-300" checked={!!form[f.name]} onChange={(e) => setForm({ ...form, [f.name]: e.target.checked })} />
                      {f.label}
                    </label>
                  ) : (
                    <input type={f.type || 'text'} className="input" value={form[f.name] ?? ''} placeholder={f.placeholder}
                      onChange={(e) => setForm({ ...form, [f.name]: e.target.value })} />
                  )}
                </div>
              ))}
            </div>
            {error && <p className="mt-4 text-sm font-medium text-red-600">{error}</p>}
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setModal(null)} className="btn-outline !py-2">Cancel</button>
              <button onClick={save} disabled={saving} className="btn-primary !py-2">{saving ? 'Saving…' : 'Save'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
