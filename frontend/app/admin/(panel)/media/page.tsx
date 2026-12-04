'use client';

import { useEffect, useState, useRef } from 'react';
import { apiFetch, apiFetchForm } from '@/lib/auth';
import { assetUrl } from '@/lib/api';
import { Upload, Trash2, Search, Pencil, X, Check } from 'lucide-react';

export default function MediaAdmin() {
  const [media, setMedia] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [folder, setFolder] = useState('');
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [editForm, setEditForm] = useState({ altText: '', title: '', folder: '' });
  const fileRef = useRef<HTMLInputElement>(null);

  async function load() {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (folder) params.set('folder', folder);
    const res = await apiFetch(`/media?${params}`);
    const data = await res.json();
    setMedia(data.media || []);
    setTotal(data.total || 0);
    setLoading(false);
  }

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [folder]);

  async function upload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append('file', file);
    const folderVal = (e.target as any).folder.value || 'general';
    fd.append('folder', folderVal);
    await apiFetchForm('/media', fd);
    setUploading(false);
    if (fileRef.current) fileRef.current.value = '';
    load();
  }

  async function saveEdit() {
    await apiFetch(`/media/${editing.id}`, { method: 'PUT', body: JSON.stringify(editForm) });
    setEditing(null);
    load();
  }

  async function remove(m: any) {
    if (!confirm(`Delete "${m.originalName}"?`)) return;
    await apiFetch(`/media/${m.id}`, { method: 'DELETE' });
    load();
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-navy">Media Library</h1>
        <p className="mt-1 text-sm text-slate-500">{total} asset{total === 1 ? '' : 's'}</p>
      </div>

      <div className="mb-6 grid gap-4 lg:grid-cols-3">
        <form onSubmit={upload} className="card flex items-end gap-3 p-4 lg:col-span-2">
          <div className="flex-1">
            <label className="label">Upload image</label>
            <input ref={fileRef} type="file" accept="image/*" required className="input !py-2" />
          </div>
          <div className="w-36">
            <label className="label">Folder</label>
            <input name="folder" className="input !py-2" placeholder="general" />
          </div>
          <button type="submit" disabled={uploading} className="btn-primary !py-2">
            <Upload className="h-4 w-4" /> {uploading ? '…' : 'Upload'}
          </button>
        </form>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input className="input !py-2 !pl-9" placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && load()} />
          </div>
          <select className="input !w-36 !py-2" value={folder} onChange={(e) => setFolder(e.target.value)}>
            <option value="">All folders</option>
            {['general', 'team', 'countries', 'events', 'pages'].map((f) => <option key={f}>{f}</option>)}
          </select>
          <button onClick={load} className="btn-outline !py-2">Go</button>
        </div>
      </div>

      {loading ? (
        <p className="py-10 text-center text-slate-400">Loading…</p>
      ) : media.length === 0 ? (
        <div className="card p-10 text-center text-slate-400">No media yet. Upload your first image above.</div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {media.map((m) => (
            <div key={m.id} className="card group overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={assetUrl(m.url)!} alt={m.altText || m.originalName} className="h-36 w-full object-cover" />
              <div className="p-3">
                <p className="truncate text-xs font-semibold text-navy" title={m.originalName}>{m.originalName}</p>
                <p className="text-[10px] text-slate-400">{m.folder} · {(m.size / 1024).toFixed(0)}KB</p>
                {m.altText && <p className="mt-1 truncate text-[10px] text-slate-500" title={m.altText}>Alt: {m.altText}</p>}
                <div className="mt-2 flex gap-1">
                  <button onClick={() => { setEditing(m); setEditForm({ altText: m.altText || '', title: m.title || '', folder: m.folder }); }}
                    className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy" title="Edit"><Pencil className="h-3.5 w-3.5" /></button>
                  <button onClick={() => remove(m)} className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600" title="Delete"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setEditing(null)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold text-navy">Edit media</h2>
              <button onClick={() => setEditing(null)} className="text-slate-400 hover:text-slate-600"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-4">
              <div><label className="label">Title</label><input className="input" value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} /></div>
              <div><label className="label">Alt text</label><input className="input" value={editForm.altText} onChange={(e) => setEditForm({ ...editForm, altText: e.target.value })} /></div>
              <div><label className="label">Folder</label><input className="input" value={editForm.folder} onChange={(e) => setEditForm({ ...editForm, folder: e.target.value })} /></div>
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={() => setEditing(null)} className="btn-outline !py-2">Cancel</button>
              <button onClick={saveEdit} className="btn-primary !py-2"><Check className="h-4 w-4" /> Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
