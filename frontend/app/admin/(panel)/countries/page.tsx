'use client';

import CrudPage from '@/components/admin/crud-page';

export default function CountriesAdmin() {
  return (
    <CrudPage
      title="Countries & Networks"
      endpoint="/countries/admin/all"
      createLabel="Add Country"
      searchKeys={['name', 'region']}
      columns={[
        { key: 'name', label: 'Country' },
        { key: 'region', label: 'Region' },
        { key: 'classification', label: 'Classification' },
        { key: 'coverage', label: 'Coverage' },
        { key: 'representative', label: 'Representative' },
      ]}
      fields={[
        { name: 'name', label: 'Country Name', required: true },
        { name: 'region', label: 'Region' },
        { name: 'classification', label: 'Classification' },
        { name: 'model', label: 'Delivery Model', type: 'textarea' },
        { name: 'coverage', label: 'Coverage' },
        { name: 'representative', label: 'Representative' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'order', label: 'Order', type: 'number' },
        { name: 'isPublished', label: 'Published', type: 'checkbox' },
      ]}
    />
  );
}
