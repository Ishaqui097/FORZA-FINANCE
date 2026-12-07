'use client';

import { useEffect, useState } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import { adminRequest } from '@/lib/api';

export default function AdminIndustriesPage() {
  const [industries, setIndustries] = useState([]);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const data = await adminRequest('/cms/industries');
    setIndustries(data || []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const togglePublish = async (ind) => {
    await adminRequest('/cms/industries', {
      method: 'PUT',
      body: JSON.stringify({ ...ind, published: !ind.published }),
    });
    setMsg(`Updated "${ind.name}"`);
    await load();
  };

  return (
    <AdminShell>
      <div className="max-w-5xl space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">CMS</p>
          <h1 className="font-serif text-3xl font-semibold text-forest-950">
            Industry Pages Management
          </h1>
        </div>

        {msg && <p className="rounded-sm bg-forest-50 p-3 text-sm text-forest-900">{msg}</p>}

        <div className="rounded-sm border border-ivory-200 bg-white overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ivory-200 bg-ivory-50 text-xs uppercase text-charcoal-600">
              <tr>
                <th className="p-3.5">Industry</th>
                <th className="p-3.5">Summary</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-100">
              {industries.map((ind) => (
                <tr key={ind.id}>
                  <td className="p-3.5 font-medium text-forest-950">{ind.name}</td>
                  <td className="p-3.5 text-xs text-charcoal-600">{ind.summary}</td>
                  <td className="p-3.5 text-xs">{ind.published ? 'Published' : 'Hidden'}</td>
                  <td className="p-3.5">
                    <button
                      type="button"
                      onClick={() => togglePublish(ind)}
                      className="rounded-sm border border-forest-900 px-3 py-1 text-xs font-semibold text-forest-900 hover:bg-forest-900 hover:text-ivory-50"
                    >
                      {ind.published ? 'Unpublish' : 'Publish'}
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
