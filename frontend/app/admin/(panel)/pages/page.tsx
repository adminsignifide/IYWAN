'use client';

import CrudPage from '@/components/admin/crud-page';

export default function PagesAdmin() {
  return (
    <CrudPage
      title="Pages"
      endpoint="/pages/admin/all"
      createLabel="New Page"
      searchKeys={['title', 'slug']}
      columns={[
        { key: 'title', label: 'Title' },
        { key: 'slug', label: 'Slug', render: (r) => <code className="text-xs">/{r.slug}</code> },
        { key: 'status', label: 'Status', render: (r) => <StatusBadge s={r.status} /> },
        { key: 'isHomepage', label: 'Home', render: (r) => r.isHomepage ? '★' : '' },
        { key: 'updatedAt', label: 'Updated', render: (r) => new Date(r.updatedAt).toLocaleDateString() },
      ]}
      fields={[
        { name: 'title', label: 'Title', required: true },
        { name: 'slug', label: 'Slug', required: true, placeholder: 'my-page' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'template', label: 'Template', placeholder: 'default' },
        { name: 'status', label: 'Status', type: 'select', options: [
          { value: 'DRAFT', label: 'Draft' }, { value: 'PUBLISHED', label: 'Published' }, { value: 'ARCHIVED', label: 'Archived' }] },
        { name: 'seoTitle', label: 'SEO Title' },
        { name: 'seoDescription', label: 'SEO Description', type: 'textarea' },
        { name: 'isHomepage', label: 'Homepage', type: 'checkbox' },
        { name: 'sortOrder', label: 'Sort Order', type: 'number' },
      ]}
    />
  );
}

function StatusBadge({ s }: { s: string }) {
  const cls = s === 'PUBLISHED' ? 'bg-green/10 text-green-700' : s === 'DRAFT' ? 'bg-gold/10 text-gold' : 'bg-slate-100 text-slate-500';
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${cls}`}>{s}</span>;
}
