'use client';

import CrudPage from '@/components/admin/crud-page';

const CATS = ['Government & Policymakers', 'Regional & Continental Bodies', 'Private Sector', 'Investors & Financial Institutions', 'Development Partners', 'Education & Research Institutions', 'Global Technology Partners', 'Community Network Partners'];

export default function PartnershipsAdmin() {
  return (
    <CrudPage
      title="Partnerships"
      endpoint="/partnerships/admin/all"
      createLabel="Add Partner"
      searchKeys={['name', 'category']}
      columns={[
        { key: 'name', label: 'Organisation' },
        { key: 'category', label: 'Category' },
        { key: 'url', label: 'URL', render: (r) => r.url ? <a href={r.url} target="_blank" rel="noreferrer" className="text-aqua hover:underline">Link</a> : '—' },
      ]}
      fields={[
        { name: 'name', label: 'Organisation Name', required: true },
        { name: 'category', label: 'Category', type: 'select', options: CATS.map((c) => ({ value: c, label: c })) },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'url', label: 'Website URL', type: 'url' },
        { name: 'logoId', label: 'Logo (Media ID)' },
        { name: 'order', label: 'Order', type: 'number' },
        { name: 'isPublished', label: 'Published', type: 'checkbox' },
      ]}
    />
  );
}
