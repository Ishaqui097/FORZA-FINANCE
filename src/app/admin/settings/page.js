'use client';

import { useEffect, useState } from 'react';
import AdminShell from '@/components/admin/AdminShell';
import { adminRequest } from '@/lib/api';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState([]);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    adminRequest('/cms/settings').then((data) => setSettings(data || [])).catch(() => {});
  }, []);

  const handleChange = (key, value) => {
    setSettings((prev) =>
      prev.map((s) => (s.settingKey === key ? { ...s, settingValue: value } : s))
    );
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = settings.map((s) => ({
      settingKey: s.settingKey,
      settingValue: s.settingValue || '',
      settingGroup: s.settingGroup,
    }));
    await adminRequest('/cms/settings', {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
    setMsg('Website settings saved.');
  };

  return (
    <AdminShell>
      <div className="max-w-4xl space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            Configuration
          </p>
          <h1 className="font-serif text-3xl font-semibold text-forest-950">
            Contact Information &amp; Website Settings
          </h1>
        </div>

        {msg && <p className="rounded-sm bg-forest-50 p-3 text-sm text-forest-900">{msg}</p>}

        <form onSubmit={handleSave} className="rounded-sm border border-ivory-200 bg-white p-6 space-y-5">
          {settings.map((s) => (
            <div key={s.settingKey}>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-1">
                {s.settingKey} <span className="text-gold-600">({s.settingGroup})</span>
              </label>
              <textarea
                rows={s.settingValue && s.settingValue.length > 90 ? 3 : 1}
                value={s.settingValue || ''}
                onChange={(e) => handleChange(s.settingKey, e.target.value)}
                className="w-full rounded-sm border border-charcoal-200 px-3 py-2 text-sm"
              />
            </div>
          ))}

          <button
            type="submit"
            className="rounded-sm bg-forest-900 px-6 py-2.5 text-sm font-semibold text-ivory-50 hover:bg-forest-800"
          >
            Save All Settings
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
