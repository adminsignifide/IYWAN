'use client';

import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/auth';
import { Plus, Pencil, Trash2, X, Check, ChevronDown, ChevronRight } from 'lucide-react';

export default function NavigationAdmin() {
  const [menus, setMenus] = useState<any[]>([]);
  const [menuTab, setMenuTab] = useState<string>('');
  const [modal, setModal] = useState<null | { menuId: string; item?: any }>(null);
  const [form, setForm] = useState({ label: '', url: '', parentId: '' });
  const [newMenu, setNewMenu] = useState('');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  async function load() {
    const res = await apiFetch('/navigation/admin/all');
    const data = await res.json();
    setMenus(data.menus || []);
    if (!menuTab && data.menus?.length) setMenuTab(data.menus[0].id);
  }
  useEffect(() => { load(); }, []);

  const menu = menus.find((m) => m.id === menuTab);
  const roots = menu?.items?.filter((i: any) => !i.parentId) || [];
  const childrenOf = (id: string) => menu?.items?.filter((i: any) => i.parentId === id) || [];

  async function addMenu() {
    if (!newMenu.trim()) return;
    await apiFetch('/navigation/admin/menus', { method: 'POST', body: JSON.stringify({ name: newMenu, location: menu?.location || 'HEADER' }) });
    setNewMenu('');
    load();
  }

  function openItem(menuId: string, item?: any, parentId?: string) {
    setForm({ label: item?.label || '', url: item?.url || '', parentId: parentId || item?.parentId || '' });
    setModal({ menuId, item });
  }

  async function save() {
    if (!form.label || !form.url) return;
    const payload = { label: form.label, url: form.url, parentId: form.parentId || undefined };
    if (modal?.item) {
      await apiFetch(`/navigation/admin/items/${modal.item.id}`, { method: 'PUT', body: JSON.stringify(payload) });
    } else {
      await apiFetch(`/navigation/admin/menus/${modal!.menuId}/items`, { method: 'POST', body: JSON.stringify(payload) });
    }
    setModal(null);
    load();
  }

  async function toggle(item: any) {
    await apiFetch(`/navigation/admin/items/${item.id}`, { method: 'PUT', body: JSON.stringify({ enabled: !item.enabled }) });
    load();
  }

  async function remove(item: any) {
    if (!confirm(`Delete "${item.label}"?`)) return;
    await apiFetch(`/navigation/admin/items/${item.id}`, { method: 'DELETE' });
    load();
  }

  function ItemRow({ item, depth = 0 }: { item: any; depth?: number }) {
    const kids = childrenOf(item.id);
    const hasKids = kids.length > 0;
    const isCollapsed = collapsed[item.id];
    return (
      <>
        <div className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-slate-50 ${!item.enabled ? 'opacity-50' : ''}`} style={{ paddingLeft: `${12 + depth * 24}px` }}>
          {hasKids ? (
            <button onClick={() => setCollapsed({ ...collapsed, [item.id]: !isCollapsed })} className="text-slate-400">
              {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          ) : <span className="w-4" />}
          <span className="flex-1 font-medium text-navy">{item.label}</span>
          <code className="hidden text-xs text-slate-400 sm:block">{item.url}</code>
          <button onClick={() => toggle(item)} className={`rounded px-2 py-0.5 text-xs font-bold ${item.enabled ? 'bg-green/10 text-green-700' : 'bg-slate-100 text-slate-400'}`}>
            {item.enabled ? 'ON' : 'OFF'}
          </button>
          <button onClick={() => openItem(menu!.id, item)} className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-navy"><Pencil className="h-4 w-4" /></button>
          {depth === 0 && <button onClick={() => openItem(menu!.id, undefined, item.id)} className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-aqua" title="Add child"><Plus className="h-4 w-4" /></button>}
          <button onClick={() => remove(item)} className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
        </div>
        {!isCollapsed && kids.map((k: any) => <ItemRow key={k.id} item={k} depth={depth + 1} />)}
      </>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-navy">Navigation</h1>
        <p className="mt-1 text-sm text-slate-500">Manage header and footer menus, including dropdown items.</p>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        {menus.map((m) => (
          <button key={m.id} onClick={() => setMenuTab(m.id)}
            className={`rounded-lg px-4 py-2 text-sm font-bold ${menuTab === m.id ? 'bg-navy text-white' : 'bg-white text-navy border border-slate-200'}`}>
            {m.name} <span className="ml-1 text-xs opacity-60">({m.location})</span>
          </button>
        ))}
        <div className="flex items-center gap-2">
          <input className="input !w-40 !py-1.5" placeholder="New menu name" value={newMenu} onChange={(e) => setNewMenu(e.target.value)} />
          <button onClick={addMenu} className="btn-outline !py-1.5 !px-3 text-xs"><Plus className="h-3.5 w-3.5" /> Menu</button>
        </div>
      </div>

      {menu && (
        <div className="card p-4">
          <div className="mb-3 flex justify-end">
            <button onClick={() => openItem(menu.id)} className="btn-primary !py-1.5 !px-3 text-xs"><Plus className="h-3.5 w-3.5" /> Add item</button>
          </div>
          <div className="space-y-1">
            {roots.map((i: any) => <ItemRow key={i.id} item={i} />)}
            {roots.length === 0 && <p className="py-6 text-center text-sm text-slate-400">No menu items yet.</p>}
          </div>
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setModal(null)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <h2 className="mb-4 font-bold text-navy">{modal.item ? 'Edit item' : 'New menu item'}</h2>
            <div className="space-y-4">
              <div><label className="label">Label</label><input className="input" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} /></div>
              <div><label className="label">URL</label><input className="input" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="/about or https://…" /></div>
              {menu && childrenOfCandidates(menu).length > 0 && !modal.item && (
                <div><label className="label">Parent (optional — for dropdown)</label>
                  <select className="input" value={form.parentId} onChange={(e) => setForm({ ...form, parentId: e.target.value })}>
                    <option value="">— Top level —</option>
                    {childrenOfCandidates(menu).map((i: any) => <option key={i.id} value={i.id}>{i.label}</option>)}
                  </select>
                </div>
              )}
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={() => setModal(null)} className="btn-outline !py-2">Cancel</button>
              <button onClick={save} className="btn-primary !py-2"><Check className="h-4 w-4" /> Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function childrenOfCandidates(menu: any) {
  return (menu.items || []).filter((i: any) => !i.parentId);
}
