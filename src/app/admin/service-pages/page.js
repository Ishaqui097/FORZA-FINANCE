'use client';

import { useEffect, useState } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import { adminRequest } from '@/lib/api';

export default function AdminServicePagesPage() {
  const [services, setServices] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [pageData, setPageData] = useState({
    heroHeadline: '',
    overview: '',
    howWeHelp: '',
    jurisdictionNote: '',
    published: true,
  });
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    adminRequest('/cms/services').then((res) => {
      const list = res.services || [];
      setServices(list);
      if (list.length) {
        setSelectedId(String(list[0].id));
      }
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    adminRequest(`/cms/service-pages?serviceId=${selectedId}`).then((p) => {
      setPageData({
        heroHeadline: p.heroHeadline || '',
        overview: p.overview || '',
        howWeHelp: p.howWeHelp || '',
        jurisdictionNote: p.jurisdictionNote || '',
        published: p.published ?? true,
      });
    }).catch(() => {});
  }, [selectedId]);

  const handleSave = async (e) => {
    e.preventDefault();
    await adminRequest('/cms/service-pages', {
      method: 'PUT',
      body: JSON.stringify({ ...pageData, serviceId: Number(selectedId) }),
    });
    setSavedMsg('Service page saved.');
  };

  return (
    <AdminShell>
      <div className="max-w-4xl space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">CMS</p>
          <h1 className="font-serif text-3xl font-semibold text-forest-950">
            Service Pages Content
          </h1>
        </div>

        <div className="rounded-sm border border-ivory-200 bg-white p-6 space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase text-charcoal-600 mb-1.5">
              Select Service Page
            </label>
            <select
              value={selectedId}
              onChange={(e) => {
                setSavedMsg('');
                setSelectedId(e.target.value);
              }}
              className="w-full rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
            >
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.category?.name} — {s.name}
                </option>
              ))}
            </select>
          </div>

          {savedMsg && (
            <p className="rounded-sm bg-forest-50 px-3.5 py-2 text-sm text-forest-900">
              {savedMsg}
            </p>
          )}

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-charcoal-600 mb-1">
                Hero Headline
              </label>
              <input
                type="text"
                value={pageData.heroHeadline}
                onChange={(e) => setPageData({ ...pageData, heroHeadline: e.target.value })}
                className="w-full rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-charcoal-600 mb-1">
                Overview
              </label>
              <textarea
                rows={3}
                value={pageData.overview}
                onChange={(e) => setPageData({ ...pageData, overview: e.target.value })}
                className="w-full rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-charcoal-600 mb-1">
                How FORZA Helps
              </label>
              <textarea
                rows={4}
                value={pageData.howWeHelp}
                onChange={(e) => setPageData({ ...pageData, howWeHelp: e.target.value })}
                className="w-full rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-charcoal-600 mb-1">
                Jurisdiction &amp; Authorization Note
              </label>
              <textarea
                rows={2}
                value={pageData.jurisdictionNote}
                onChange={(e) => setPageData({ ...pageData, jurisdictionNote: e.target.value })}
                className="w-full rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
              />
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={pageData.published}
                onChange={(e) => setPageData({ ...pageData, published: e.target.checked })}
              />
              Published
            </label>

            <button
              type="submit"
              className="rounded-sm bg-forest-900 px-6 py-2.5 text-sm font-semibold text-ivory-50 hover:bg-forest-800"
            >
              Save Service Page
            </button>
          </form>
        </div>
      </div>
    </AdminShell>
  );
}
