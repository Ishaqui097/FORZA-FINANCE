'use client';

import { useEffect, useState } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import { adminRequest } from '@/lib/api';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ fullName: '', email: '', password: '', role: 'ADVISOR' });
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const load = async () => {
    setUsers((await adminRequest('/users')) || []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');
    try {
      await adminRequest('/users', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setMsg('User created.');
      setForm({ fullName: '', email: '', password: '', role: 'ADVISOR' });
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleActive = async (u) => {
    await adminRequest('/users', {
      method: 'PATCH',
      body: JSON.stringify({ id: u.id, active: !u.active }),
    });
    await load();
  };

  return (
    <AdminShell>
      <div className="max-w-5xl space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Access</p>
          <h1 className="font-serif text-3xl font-semibold text-forest-950">User Management</h1>
        </div>

        {msg && <p className="rounded-sm bg-forest-50 p-3 text-sm text-forest-900">{msg}</p>}
        {error && <p className="rounded-sm bg-red-50 p-3 text-sm text-red-800">{error}</p>}

        <form onSubmit={handleCreate} className="rounded-sm border border-ivory-200 bg-white p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            required
            placeholder="Full Name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
          />
          <input
            type="email"
            required
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
          />
          <input
            type="password"
            required
            placeholder="Initial Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
          />
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
          >
            <option value="ADVISOR">ADVISOR</option>
            <option value="CONTENT_EDITOR">CONTENT_EDITOR</option>
            <option value="SUPER_ADMIN">SUPER_ADMIN</option>
          </select>
          <button
            type="submit"
            className="sm:col-span-2 w-fit rounded-sm bg-forest-900 px-5 py-2 text-sm font-semibold text-ivory-50"
          >
            Create User
          </button>
        </form>

        <div className="rounded-sm border border-ivory-200 bg-white overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ivory-200 bg-ivory-50 text-xs uppercase text-charcoal-600">
              <tr>
                <th className="p-3.5">Name</th>
                <th className="p-3.5">Email</th>
                <th className="p-3.5">Role</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="p-3.5 font-medium">{u.fullName}</td>
                  <td className="p-3.5 text-xs">{u.email}</td>
                  <td className="p-3.5 text-xs">{u.role}</td>
                  <td className="p-3.5 text-xs">{u.active ? 'Active' : 'Disabled'}</td>
                  <td className="p-3.5">
                    <button
                      type="button"
                      onClick={() => toggleActive(u)}
                      className="rounded-sm border border-forest-900 px-3 py-1 text-xs font-semibold text-forest-900"
                    >
                      {u.active ? 'Disable' : 'Enable'}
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

