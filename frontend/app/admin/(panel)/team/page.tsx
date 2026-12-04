'use client';

import CrudPage from '@/components/admin/crud-page';

const CATS = ['LEADERSHIP', 'REGIONAL', 'COUNTRY'];

export default function TeamAdmin() {
  return (
    <CrudPage
      title="Team Members"
      endpoint="/team/admin/all"
      createLabel="Add Member"
      searchKeys={['name', 'title']}
      columns={[
        { key: 'name', label: 'Name' },
        { key: 'title', label: 'Title' },
        { key: 'category', label: 'Category' },
        { key: 'isPublished', label: 'Published', render: (r) => r.isPublished ? '✓' : '—' },
      ]}
      fields={[
        { name: 'name', label: 'Name', required: true },
        { name: 'title', label: 'Job Title', required: true },
        { name: 'category', label: 'Category', type: 'select', options: CATS.map((c) => ({ value: c, label: c })) },
        { name: 'bio', label: 'Biography', type: 'textarea' },
        { name: 'linkedinUrl', label: 'LinkedIn URL', type: 'url' },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'photoId', label: 'Photo (Media ID)', placeholder: 'Select from Media Library' },
        { name: 'order', label: 'Order', type: 'number' },
        { name: 'isPublished', label: 'Published', type: 'checkbox' },
      ]}
    />
  );
}
