'use client';

import { useEffect, useState } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import { adminRequest } from '@/lib/api';

const EMPTY_FORM = {
  id: null,
  title: '',
  slug: '',
  excerpt: '',
  contentMarkdown: '',
  readTimeMinutes: 4,
  status: 'DRAFT',
  categoryId: '',
};

export default function AdminInsightsPage() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const res = await adminRequest('/cms/insights');
    setPosts(res.posts || []);
    setCategories(res.categories || []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      categoryId: form.categoryId ? Number(form.categoryId) : null,
    };
    if (form.id) {
      await adminRequest('/cms/insights', {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
      setMsg('Article updated.');
    } else {
      await adminRequest('/cms/insights', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      setMsg('Article created.');
    }
    setForm(EMPTY_FORM);
    await load();
  };

  const handleDelete = async (id) => {
    await adminRequest(`/cms/insights?id=${id}`, { method: 'DELETE' });
    setMsg('Article deleted.');
    await load();
  };

  return (
    <AdminShell>
      <div className="max-w-6xl space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">CMS</p>
          <h1 className="font-serif text-3xl font-semibold text-forest-950">
            Blog &amp; Insights Management
          </h1>
        </div>

        {msg && <p className="rounded-sm bg-forest-50 p-3 text-sm text-forest-900">{msg}</p>}

        <form onSubmit={handleSubmit} className="rounded-sm border border-ivory-200 bg-white p-6 space-y-4">
          <h2 className="font-serif text-xl font-semibold text-forest-950">
            {form.id ? 'Edit Article' : 'Create New Article'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Article Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              placeholder="url-slug-here"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              className="rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
            />
            <select
              value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
              className="rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
            >
              <option value="">Select Category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
            >
              <option value="DRAFT">DRAFT</option>
              <option value="PUBLISHED">PUBLISHED</option>
              <option value="ARCHIVED">ARCHIVED</option>
            </select>
          </div>

          <input
            type="text"
            placeholder="Short excerpt"
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            className="w-full rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
          />
          <textarea
            rows={6}
            required
            placeholder="Article content..."
            value={form.contentMarkdown}
            onChange={(e) => setForm({ ...form, contentMarkdown: e.target.value })}
            className="w-full rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
          />

          <div className="flex gap-3">
            <button
              type="submit"
              className="rounded-sm bg-forest-900 px-5 py-2 text-sm font-semibold text-ivory-50"
            >
              {form.id ? 'Update Article' : 'Create Article'}
            </button>
            {form.id && (
              <button
                type="button"
                onClick={() => setForm(EMPTY_FORM)}
                className="rounded-sm border border-charcoal-200 px-4 py-2 text-sm"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="rounded-sm border border-ivory-200 bg-white overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ivory-200 bg-ivory-50 text-xs uppercase text-charcoal-600">
              <tr>
                <th className="p-3.5">Title</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-100">
              {posts.map((p) => (
                <tr key={p.id}>
                  <td className="p-3.5 font-medium text-forest-950">{p.title}</td>
                  <td className="p-3.5 text-xs">{p.status}</td>
                  <td className="p-3.5 flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          id: p.id,
                          title: p.title,
                          slug: p.slug,
                          excerpt: p.excerpt || '',
                          contentMarkdown: p.contentMarkdown || '',
                          readTimeMinutes: p.readTimeMinutes || 4,
                          status: p.status,
                          categoryId: p.category?.id ? String(p.category.id) : '',
                        })
                      }
                      className="text-xs font-semibold text-forest-900 underline"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p.id)}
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
