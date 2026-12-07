'use client';

import { useEffect, useState } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import { adminRequest } from '@/lib/api';

export default function AdminServicesPage() {
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [statusMsg, setStatusMsg] = useState('');

  const loadData = async () => {
    const res = await adminRequest('/cms/services');
    setCategories(res.categories || []);
    setServices(res.services || []);
  };

  useEffect(() => {
    loadData().catch(() => {});
  }, []);

  const toggleServicePublish = async (srv) => {
    await adminRequest('/cms/services', {
      method: 'PUT',
      body: JSON.stringify({ id: srv.id, published: !srv.published }),
    });
    setStatusMsg(`Updated "${srv.name}"`);
    await loadData();
  };

  return (
    <AdminShell>
      <div className="max-w-6xl space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">CMS</p>
          <h1 className="font-serif text-3xl font-semibold text-forest-950">
            Services Management
          </h1>
        </div>

        {statusMsg && (
          <p className="rounded-sm bg-forest-50 border border-forest-800/20 px-4 py-2 text-sm text-forest-900">
            {statusMsg}
          </p>
        )}

        <div className="rounded-sm border border-ivory-200 bg-white p-6">
          <h2 className="font-serif text-xl font-semibold text-forest-950 mb-4">
            Service Divisions ({categories.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categories.map((cat) => (
              <div key={cat.id} className="rounded-sm border border-ivory-200 p-4">
                <p className="font-semibold text-forest-950">{cat.name}</p>
                <p className="text-xs text-charcoal-600 mt-1">{cat.tagline}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-sm border border-ivory-200 bg-white overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ivory-200 bg-ivory-50 text-xs uppercase text-charcoal-600">
              <tr>
                <th className="p-3.5">Service</th>
                <th className="p-3.5">Division</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-100">
              {services.map((srv) => (
                <tr key={srv.id}>
                  <td className="p-3.5 font-medium text-forest-950">{srv.name}</td>
                  <td className="p-3.5 text-xs text-charcoal-600">{srv.category?.name}</td>
                  <td className="p-3.5 text-xs">
                    {srv.published ? 'Published' : 'Unpublished'}
                  </td>
                  <td className="p-3.5">
                    <button
                      type="button"
                      onClick={() => toggleServicePublish(srv)}
                      className="rounded-sm border border-forest-900 px-3 py-1 text-xs font-semibold text-forest-900 hover:bg-forest-900 hover:text-ivory-50"
                    >
                      {srv.published ? 'Unpublish' : 'Publish'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
