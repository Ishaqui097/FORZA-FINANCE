'use client';

import { useEffect, useState } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import { adminRequest } from '@/lib/api';

export default function AdminMediaPage() {
  const [assets, setAssets] = useState([]);
  const [fileName, setFileName] = useState('');
  const [storageUrl, setStorageUrl] = useState('');
  const [altText, setAltText] = useState('');

  const load = async () => {
    setAssets((await adminRequest('/cms/media')) || []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    await adminRequest('/cms/media', {
      method: 'POST',
      body: JSON.stringify({ fileName, storageUrl, altText }),
    });
    setFileName('');
    setStorageUrl('');
    setAltText('');
    await load();
  };

  const handleDelete = async (id) => {
    await adminRequest(`/cms/media?id=${id}`, { method: 'DELETE' });
    await load();
  };

  return (
    <AdminShell>
      <div className="max-w-5xl space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">CMS</p>
          <h1 className="font-serif text-3xl font-semibold text-forest-950">Media Assets</h1>
        </div>

        <form onSubmit={handleAdd} className="rounded-sm border border-ivory-200 bg-white p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            required
            placeholder="File name (e.g. office-hero.jpg)"
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            className="rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
          />
          <input
            type="url"
            required
            placeholder="https://..."
            value={storageUrl}
            onChange={(e) => setStorageUrl(e.target.value)}
            className="rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Alt text"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            className="rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="sm:col-span-3 w-fit rounded-sm bg-forest-900 px-5 py-2 text-sm font-semibold text-ivory-50"
          >
            Register Media Asset
          </button>
        </form>

        <div className="rounded-sm border border-ivory-200 bg-white overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ivory-200 bg-ivory-50 text-xs uppercase text-charcoal-600">
              <tr>
                <th className="p-3.5">File Name</th>
                <th className="p-3.5">URL</th>
                <th className="p-3.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-100">
              {assets.map((a) => (
                <tr key={a.id}>
                  <td className="p-3.5 font-medium">{a.fileName}</td>
                  <td className="p-3.5 text-xs text-charcoal-600 break-all">{a.storageUrl}</td>
                  <td className="p-3.5">
                    <button
                      type="button"
                      onClick={() => handleDelete(a.id)}
                      className="text-xs font-semibold text-red-700 underline"
                    >
                      Delete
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

