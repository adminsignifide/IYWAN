'use client';

import CrudPage from '@/components/admin/crud-page';

const TYPES = ['COMMUNITY', 'ROUNDTABLE', 'EXHIBITION', 'WORKSHOP', 'SUMMIT'];
const STATUS = ['UPCOMING', 'ONGOING', 'COMPLETED', 'CANCELLED', 'PLANNED'];

export default function EventsAdmin() {
  return (
    <CrudPage
      title="Events & Convenings"
      endpoint="/events/admin/all"
      createLabel="New Event"
      searchKeys={['title', 'location']}
      columns={[
        { key: 'title', label: 'Title' },
        { key: 'type', label: 'Type' },
        { key: 'date', label: 'Date', render: (r) => r.date ? new Date(r.date).toLocaleDateString() : 'TBD' },
        { key: 'status', label: 'Status', render: (r) => <span className="rounded-full bg-navy/5 px-2.5 py-0.5 text-xs font-bold text-navy">{r.status}</span> },
        { key: 'isFeatured', label: 'Featured', render: (r) => r.isFeatured ? '★' : '' },
      ]}
      fields={[
        { name: 'title', label: 'Title', required: true },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'type', label: 'Type', type: 'select', options: TYPES.map((t) => ({ value: t, label: t })) },
        { name: 'date', label: 'Date', type: 'date' },
        { name: 'endDate', label: 'End Date', type: 'date' },
        { name: 'location', label: 'Location' },
        { name: 'registrationUrl', label: 'Registration URL', type: 'url' },
        { name: 'status', label: 'Status', type: 'select', options: STATUS.map((s) => ({ value: s, label: s })) },
        { name: 'isFeatured', label: 'Featured', type: 'checkbox' },
        { name: 'coverImageId', label: 'Cover Image (Media ID)' },
      ]}
    />
  );
}
