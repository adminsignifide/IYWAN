'use client';

import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/auth';

export default function AuditAdmin() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const res = await apiFetch('/admin/audit-logs');
      const data = await res.json();
      setLogs(data.logs || []);
      setLoading(false);
    })();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-navy">Audit Log</h1>
      <p className="mt-1 text-sm text-slate-500">Recent administrative activity ({logs.length} entries)</p>
      <div className="card mt-6 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-4 py-3 font-semibold text-navy">When</th>
              <th className="px-4 py-3 font-semibold text-navy">User</th>
              <th className="px-4 py-3 font-semibold text-navy">Action</th>
              <th className="px-4 py-3 font-semibold text-navy">Entity</th>
              <th className="px-4 py-3 font-semibold text-navy">IP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading && <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-400">Loading…</td></tr>}
            {!loading && logs.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-400">No activity recorded.</td></tr>}
            {logs.map((l) => (
              <tr key={l.id}>
                <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-500">{new Date(l.createdAt).toLocaleString()}</td>
                <td className="px-4 py-3 text-slate-700">{l.user?.name || '—'}</td>
                <td className="px-4 py-3"><span className="rounded bg-navy/5 px-2 py-0.5 text-xs font-bold text-navy">{l.action}</span></td>
                <td className="px-4 py-3 text-xs text-slate-500">{l.entity || '—'}{l.entityId ? ` #${l.entityId.slice(0, 8)}` : ''}</td>
                <td className="px-4 py-3 text-xs text-slate-400">{l.ipAddress || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
