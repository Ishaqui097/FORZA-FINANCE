'use client';

import { useEffect, useState, useCallback } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import { adminRequest } from '@/lib/api';

const STATUSES = ['', 'NEW', 'IN_REVIEW', 'CONTACTED', 'QUALIFIED', 'CLOSED', 'SPAM'];

export default function AdminEnquiriesPage() {
  const [items, setItems] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [users, setUsers] = useState([]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const loadEnquiries = useCallback(async () => {
    try {
      const qs = new URLSearchParams();
      if (statusFilter) qs.set('status', statusFilter);
      if (search.trim()) qs.set('search', search.trim());
      const res = await adminRequest(`/enquiries?${qs.toString()}`);
      setItems(res.items || []);
    } catch (err) {
      setError(err.message);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    loadEnquiries();
    adminRequest('/users').then(setUsers).catch(() => {});
  }, [loadEnquiries]);

  const openDetail = async (id) => {
    const detail = await adminRequest(`/enquiries/${id}`);
    setSelected(detail);
  };

  const handleStatusChange = async (id, newStatus) => {
    await adminRequest(`/enquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: newStatus }),
    });
    await loadEnquiries();
    if (selected?.id === id) await openDetail(id);
  };

  const handleAssign = async (id, userId) => {
    await adminRequest(`/enquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ assignedToId: userId ? Number(userId) : null }),
    });
    await loadEnquiries();
    if (selected?.id === id) await openDetail(id);
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!note.trim() || !selected) return;
    await adminRequest(`/enquiries/${selected.id}`, {
      method: 'POST',
      body: JSON.stringify({ notes: note.trim() }),
    });
    setNote('');
    await openDetail(selected.id);
  };

  return (
    <AdminShell>
      <div className="max-w-7xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Lead Pipeline
            </p>
            <h1 className="font-serif text-3xl font-semibold text-forest-950">
              Enquiries &amp; Leads
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, company, ref..."
              className="rounded-sm border border-charcoal-200 bg-white px-3 py-2 text-sm"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-sm border border-charcoal-200 bg-white px-3 py-2 text-sm"
            >
              {STATUSES.map((s) => (
                <option key={s || 'ALL'} value={s}>
                  {s || 'All Statuses'}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <p className="rounded-sm border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            {error}
          </p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-sm border border-ivory-200 bg-white overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-ivory-200 bg-ivory-50 text-xs uppercase tracking-wider text-charcoal-600">
                <tr>
                  <th className="p-3.5">Ref</th>
                  <th className="p-3.5">Client / Company</th>
                  <th className="p-3.5">Service</th>
                  <th className="p-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-100">
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-charcoal-500">
                      No enquiries match the current filter.
                    </td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <tr
                      key={item.id}
                      onClick={() => openDetail(item.id)}
                      className={`cursor-pointer hover:bg-ivory-50 ${
                        selected?.id === item.id ? 'bg-forest-50' : ''
                      }`}
                    >
                      <td className="p-3.5 font-mono text-xs font-semibold text-forest-900">
                        {item.referenceCode}
                      </td>
                      <td className="p-3.5">
                        <p className="font-medium text-forest-950">{item.fullName}</p>
                        <p className="text-xs text-charcoal-500">{item.companyName}</p>
                      </td>
                      <td className="p-3.5 text-xs text-charcoal-700">
                        {item.serviceRequired}
                      </td>
                      <td className="p-3.5">
                        <span className="inline-block rounded-sm bg-ivory-100 px-2 py-0.5 text-xs font-semibold text-forest-900">
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="lg:col-span-5">
            {selected ? (
              <div className="rounded-sm border border-ivory-200 bg-white p-6 space-y-5">
                <div className="border-b border-ivory-200 pb-4">
                  <p className="font-mono text-xs text-gold-600">{selected.referenceCode}</p>
                  <h2 className="font-serif text-2xl font-semibold text-forest-950">
                    {selected.fullName}
                  </h2>
                  <p className="text-sm text-charcoal-600">
                    {selected.companyName} &bull; {selected.businessType}
                  </p>
                </div>

                <div className="text-xs space-y-1.5 text-charcoal-700">
                  <p><strong>Email:</strong> {selected.businessEmail}</p>
                  <p><strong>Phone:</strong> {selected.phoneNumber}</p>
                  <p><strong>Country:</strong> {selected.country}</p>
                  <p><strong>Service:</strong> {selected.serviceRequired}</p>
                  <p><strong>Type:</strong> {selected.enquiryType}</p>
                </div>

                <div className="rounded-sm bg-ivory-50 p-3.5 text-sm text-charcoal-700">
                  {selected.message}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-charcoal-600 mb-1">
                      Status
                    </label>
                    <select
                      value={selected.status}
                      onChange={(e) => handleStatusChange(selected.id, e.target.value)}
                      className="w-full rounded-sm border border-charcoal-200 px-2.5 py-2 text-xs"
                    >
                      {STATUSES.filter(Boolean).map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-charcoal-600 mb-1">
                      Assign To
                    </label>
                    <select
                      value={selected.assignedToId || ''}
                      onChange={(e) => handleAssign(selected.id, e.target.value)}
                      className="w-full rounded-sm border border-charcoal-200 px-2.5 py-2 text-xs"
                    >
                      <option value="">Unassigned</option>
                      {users.map((u) => (
                        <option key={u.id} value={u.id}>{u.fullName}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <form onSubmit={handleAddNote} className="space-y-2">
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Add internal activity note..."
                    className="w-full rounded-sm border border-charcoal-200 p-2.5 text-xs"
                  />
                  <button
                    type="submit"
                    className="rounded-sm bg-forest-900 px-4 py-1.5 text-xs font-semibold text-ivory-50"
                  >
                    Save Note
                  </button>
                </form>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500 mb-2">
                    Activity Log
                  </p>
                  <ul className="space-y-2 max-h-48 overflow-y-auto text-xs">
                    {(selected.activities || []).map((a) => (
                      <li key={a.id} className="border-l-2 border-gold-400 pl-3 py-0.5">
                        <span className="font-semibold text-forest-950">{a.actorName}</span>{' '}
                        <span className="text-charcoal-500">({a.activityType})</span>
                        <p className="text-charcoal-700">{a.notes}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="rounded-sm border border-ivory-200 bg-white p-8 text-center text-sm text-charcoal-500">
                Select an enquiry from the table to view details, update status, or assign a team member.
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
