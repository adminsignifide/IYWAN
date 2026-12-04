'use client';

import CrudPage from '@/components/admin/crud-page';

const ROLES = ['SUPER_ADMIN', 'ADMINISTRATOR', 'CONTENT_EDITOR', 'MEDIA_MANAGER', 'EVENTS_MANAGER'];

export default function UsersAdmin() {
  return (
    <CrudPage
      title="Admin Users"
      endpoint="/admin/users"
      createLabel="Add User"
      searchKeys={['name', 'email']}
      columns={[
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Role' },
        { key: 'isActive', label: 'Active', render: (r) => r.isActive ? '✓' : '—' },
        { key: 'lastLoginAt', label: 'Last login', render: (r) => r.lastLoginAt ? new Date(r.lastLoginAt).toLocaleDateString() : 'Never' },
      ]}
      fields={[
        { name: 'name', label: 'Name', required: true },
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'role', label: 'Role', type: 'select', options: ROLES.map((r) => ({ value: r, label: r.replace('_', ' ') })) },
        { name: 'password', label: 'Password (min 8 chars, leave blank to keep)', type: 'password', placeholder: '••••••••' },
        { name: 'isActive', label: 'Active', type: 'checkbox' },
      ]}
    />
  );
}
