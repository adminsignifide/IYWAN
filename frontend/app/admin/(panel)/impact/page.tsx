'use client';

import CrudPage from '@/components/admin/crud-page';

const CATS = ['MEMBERSHIP', 'ENTERPRISE', 'TRADE', 'EMPLOYMENT', 'INVESTMENT', 'DIGITAL', 'POLICY', 'GENERAL'];

export default function ImpactAdmin() {
  return (
    <CrudPage
      title="Impact Indicators"
      endpoint="/impact/admin/all"
      createLabel="Add Indicator"
      searchKeys={['name']}
      columns={[
        { key: 'name', label: 'Indicator' },
        { key: 'category', label: 'Category' },
        { key: 'value', label: 'Value', render: (r) => r.value != null ? `${r.value}${r.unit ? ` ${r.unit}` : ''}` : '—' },
        { key: 'isTarget', label: 'Type', render: (r) => r.isTarget ? 'Target' : 'Actual' },
      ]}
      fields={[
        { name: 'name', label: 'Indicator Name', required: true },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'category', label: 'Category', type: 'select', options: CATS.map((c) => ({ value: c, label: c })) },
        { name: 'value', label: 'Value (leave blank if not yet measured)', type: 'number' },
        { name: 'unit', label: 'Unit', placeholder: 'e.g. %, enterprises, USD' },
        { name: 'isTarget', label: 'This is a target/projection', type: 'checkbox' },
        { name: 'order', label: 'Order', type: 'number' },
        { name: 'isPublished', label: 'Published', type: 'checkbox' },
      ]}
    />
  );
}
