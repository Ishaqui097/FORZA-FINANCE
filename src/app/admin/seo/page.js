'use client';

import { useEffect, useState } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import { adminRequest } from '@/lib/api';

export default function AdminSeoPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    routePath: '/',
    metaTitle: '',
    metaDescription: '',
    canonicalUrl: '',
    robotsDirective: 'index,follow',
  });
  const [msg, setMsg] = useState('');

  const load = async () => {
    setItems((await adminRequest('/cms/seo')) || []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    await adminRequest('/cms/seo', {
      method: 'PUT',
      body: JSON.stringify(form),
    });
    setMsg(`Saved SEO metadata for ${form.routePath}`);
    await load();
  };

  return (
    <AdminShell>
      <div className="max-w-5xl space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">SEO</p>
          <h1 className="font-serif text-3xl font-semibold text-forest-950">SEO Management</h1>
        </div>

        {msg && <p className="rounded-sm bg-forest-50 p-3 text-sm text-forest-900">{msg}</p>}

        <form onSubmit={handleSave} className="rounded-sm border border-ivory-200 bg-white p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Route Path (e.g. / or /services/taxation-tax-advisory)"
              value={form.routePath}
              onChange={(e) => setForm({ ...form, routePath: e.target.value })}
              className="rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Robots Directive (e.g. index,follow)"
              value={form.robotsDirective}
              onChange={(e) => setForm({ ...form, robotsDirective: e.target.value })}
              className="rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
            />
          </div>
          <input
            type="text"
            placeholder="Meta Title"
            value={form.metaTitle}
            onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
            className="w-full rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
          />
          <textarea
            rows={2}
            placeholder="Meta Description"
            value={form.metaDescription}
            onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
            className="w-full rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Canonical URL"
            value={form.canonicalUrl}
            onChange={(e) => setForm({ ...form, canonicalUrl: e.target.value })}
            className="w-full rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-sm bg-forest-900 px-5 py-2 text-sm font-semibold text-ivory-50"
          >
            Save SEO Metadata
          </button>
        </form>

        <div className="rounded-sm border border-ivory-200 bg-white overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ivory-200 bg-ivory-50 text-xs uppercase text-charcoal-600">
              <tr>
                <th className="p-3.5">Route</th>
                <th className="p-3.5">Meta Title</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-100">
              {items.map((i) => (
                <tr
                  key={i.id}
                  onClick={() =>
                    setForm({
                      routePath: i.routePath,
                      metaTitle: i.metaTitle || '',
                      metaDescription: i.metaDescription || '',
                      canonicalUrl: i.canonicalUrl || '',
                      robotsDirective: i.robotsDirective || 'index,follow',
                    })
                  }
                  className="cursor-pointer hover:bg-ivory-50"
                >
                  <td className="p-3.5 font-mono text-xs">{i.routePath}</td>
                  <td className="p-3.5">{i.metaTitle}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
