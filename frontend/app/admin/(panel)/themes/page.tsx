'use client';

import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/auth';
import { Check, Plus, RotateCcw, Star } from 'lucide-react';

const DEFAULTS = {
  name: 'IYWAN Institutional',
  primaryColor: '#003B64', secondaryColor: '#009DC4', accentColor: '#4D9221',
  goldColor: '#D4AF37', tealColor: '#007B83', fontFamily: 'Inter',
  darkMode: false, borderRadius: 12,
};

const PRESETS = [
  { ...DEFAULTS },
  { name: 'Modern Corporate', primaryColor: '#1e3a8a', secondaryColor: '#0ea5e9', accentColor: '#16a34a', fontFamily: 'Manrope', borderRadius: 8, darkMode: false },
  { name: 'Clean Minimal', primaryColor: '#111827', secondaryColor: '#6b7280', accentColor: '#4D9221', fontFamily: 'Plus Jakarta Sans', borderRadius: 4, darkMode: false },
  { name: 'Dark Professional', primaryColor: '#0f172a', secondaryColor: '#334155', accentColor: '#D4AF37', fontFamily: 'Inter', borderRadius: 10, darkMode: true },
];

export default function ThemesAdmin() {
  const [themes, setThemes] = useState<any[]>([]);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState<any>({ ...DEFAULTS });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  async function load() {
    const res = await apiFetch('/themes');
    const data = await res.json();
    setThemes(data.themes || []);
  }
  useEffect(() => { load(); }, []);

  function startEdit(t: any) {
    setEditing(t);
    setForm({
      name: t.name, primaryColor: t.primaryColor, secondaryColor: t.secondaryColor,
      accentColor: t.accentColor, goldColor: t.goldColor, tealColor: t.tealColor,
      fontFamily: t.fontFamily, darkMode: t.darkMode, borderRadius: t.borderRadius,
    });
  }

  function startCreate() {
    setEditing(null);
    setForm({ ...DEFAULTS, name: 'New Theme' });
  }

  function applyPreset(p: any) {
    setForm({ ...form, ...p, name: form.name === 'New Theme' ? p.name : form.name });
  }

  async function save() {
    setSaving(true);
    setMsg('');
    const payload = { ...form };
    const res = editing
      ? await apiFetch(`/themes/${editing.id}`, { method: 'PUT', body: JSON.stringify(payload) })
      : await apiFetch('/themes', { method: 'POST', body: JSON.stringify(payload) });
    setSaving(false);
    if (!res.ok) { setMsg('Save failed'); return; }
    setMsg('Saved.');
    setEditing(null);
    load();
  }

  async function activate(t: any) {
    await apiFetch(`/themes/${t.id}/activate`, { method: 'POST' });
    load();
  }

  const colorFields = [
    { key: 'primaryColor', label: 'Primary (institutional)' },
    { key: 'secondaryColor', label: 'Secondary (connectivity)' },
    { key: 'accentColor', label: 'Accent (community)' },
    { key: 'goldColor', label: 'Gold (investment)' },
    { key: 'tealColor', label: 'Teal (technology)' },
  ];

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-navy">Theme & Branding</h1>
          <p className="mt-1 text-sm text-slate-500">Customize colours, typography and appearance. Changes apply after activation.</p>
        </div>
        <button onClick={startCreate} className="btn-primary !py-2"><Plus className="h-4 w-4" /> New Theme</button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4">
          {themes.map((t) => (
            <div key={t.id} className={`card p-4 ${t.isActive ? 'ring-2 ring-aqua' : ''}`}>
              <div className="flex items-center justify-between">
                <p className="font-bold text-navy">{t.name}</p>
                {t.isActive && <span className="rounded-full bg-aqua/10 px-2 py-0.5 text-xs font-bold text-aqua">ACTIVE</span>}
              </div>
              <div className="mt-3 flex gap-1.5">
                {[t.primaryColor, t.secondaryColor, t.accentColor, t.goldColor, t.tealColor].map((c, i) => (
                  <span key={i} className="h-6 w-6 rounded-md border border-slate-200" style={{ background: c }} title={c} />
                ))}
              </div>
              <div className="mt-3 flex gap-2">
                <button onClick={() => startEdit(t)} className="btn-outline !px-3 !py-1.5 text-xs">Edit</button>
                {!t.isActive && <button onClick={() => activate(t)} className="btn-primary !px-3 !py-1.5 text-xs"><Star className="h-3.5 w-3.5" /> Activate</button>}
              </div>
            </div>
          ))}
        </div>

        {(editing || form.name) && (
          <div className="card p-6 lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold text-navy">{editing ? `Edit: ${editing.name}` : 'New theme'}</h2>
              <button onClick={() => setForm({ ...DEFAULTS, name: '' })} className="text-xs text-slate-400 hover:text-navy"><RotateCcw className="mr-1 inline h-3.5 w-3.5" />Reset</button>
            </div>

            <div className="mb-4">
              <p className="label">Presets</p>
              <div className="flex flex-wrap gap-2">
                {PRESETS.map((p) => <button key={p.name} onClick={() => applyPreset(p)} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-navy hover:text-white">{p.name}</button>)}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2"><label className="label">Theme name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              {colorFields.map((f) => (
                <div key={f.key}>
                  <label className="label">{f.label}</label>
                  <div className="flex items-center gap-2">
                    <input type="color" className="h-10 w-14 cursor-pointer rounded border border-slate-300" value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
                    <input className="input font-mono text-xs" value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
                  </div>
                </div>
              ))}
              <div>
                <label className="label">Font family</label>
                <select className="input" value={form.fontFamily} onChange={(e) => setForm({ ...form, fontFamily: e.target.value })}>
                  {['Inter', 'Manrope', 'Plus Jakarta Sans'].map((f) => <option key={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Border radius: {form.borderRadius}px</label>
                <input type="range" min="0" max="24" className="w-full" value={form.borderRadius} onChange={(e) => setForm({ ...form, borderRadius: Number(e.target.value) })} />
              </div>
              <div className="flex items-center gap-2 pt-6">
                <input type="checkbox" id="dark" className="h-4 w-4" checked={form.darkMode} onChange={(e) => setForm({ ...form, darkMode: e.target.checked })} />
                <label htmlFor="dark" className="text-sm text-slate-700">Dark mode</label>
              </div>
            </div>

            {/* Preview */}
            <div className="mt-6 rounded-xl border border-slate-200 p-5" style={{ background: form.darkMode ? '#0f172a' : '#fff' }}>
              <p className="text-xs uppercase tracking-widest" style={{ color: form.secondaryColor }}>Preview</p>
              <p className="mt-1 text-xl font-bold" style={{ color: form.primaryColor, fontFamily: form.fontFamily }}>Transforming Aquaculture</p>
              <div className="mt-3 flex gap-2">
                <span className="rounded-lg px-4 py-2 text-sm font-bold text-white" style={{ background: form.primaryColor, borderRadius: form.borderRadius }}>Primary</span>
                <span className="rounded-lg px-4 py-2 text-sm font-bold text-white" style={{ background: form.accentColor, borderRadius: form.borderRadius }}>Accent</span>
                <span className="rounded-lg px-4 py-2 text-sm font-bold" style={{ background: form.goldColor, color: form.primaryColor, borderRadius: form.borderRadius }}>Gold</span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button onClick={save} disabled={saving || !form.name} className="btn-primary !py-2">{saving ? 'Saving…' : 'Save theme'}</button>
              {editing && !editing.isActive && <button onClick={async () => { await save(); await activate({ ...editing, ...form }); }} className="btn-accent !py-2">Save & Activate</button>}
              {msg && <span className="text-sm text-green-700">{msg}</span>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
