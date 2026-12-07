'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import AdminShell from '@/components/admin/AdminShell';
import { adminRequest } from '@/lib/api';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    adminRequest('/dashboard')
      .then(setStats)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <AdminShell>
      <div className="max-w-6xl space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            Overview
          </p>
          <h1 className="font-serif text-3xl font-semibold text-forest-950">
            Admin Dashboard
          </h1>
        </div>

        {error && (
          <p className="rounded-sm border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            {error}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {[
            { label: 'Total Enquiries', value: stats?.totalEnquiries ?? '—' },
            { label: 'New Leads', value: stats?.newEnquiries ?? '—' },
            { label: 'Qualified Leads', value: stats?.qualifiedEnquiries ?? '—' },
            { label: 'Active Services', value: stats?.totalServices ?? '—' },
            { label: 'Insights Articles', value: stats?.totalInsights ?? '—' },
          ].map((card) => (
            <div
              key={card.label}
              className="rounded-sm border border-ivory-200 bg-white p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                {card.label}
              </p>
              <p className="mt-2 font-serif text-3xl font-semibold text-forest-950">
                {card.value}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link
            href="/admin/enquiries"
            className="rounded-sm border border-ivory-200 bg-white p-6 hover:border-forest-800/40"
          >
            <h2 className="font-serif text-xl font-semibold text-forest-950">
              Review Enquiries &amp; Leads
            </h2>
            <p className="mt-1.5 text-sm text-charcoal-600">
              Filter incoming client enquiries, update status, and assign team members.
            </p>
          </Link>
          <Link
            href="/admin/insights"
            className="rounded-sm border border-ivory-200 bg-white p-6 hover:border-forest-800/40"
          >
            <h2 className="font-serif text-xl font-semibold text-forest-950">
              Publish Insights
            </h2>
            <p className="mt-1.5 text-sm text-charcoal-600">
              Draft, edit, and publish tax and regulatory briefings.
            </p>
          </Link>
          <Link
            href="/admin/settings"
            className="rounded-sm border border-ivory-200 bg-white p-6 hover:border-forest-800/40"
          >
            <h2 className="font-serif text-xl font-semibold text-forest-950">
              Configure Contact &amp; Site Settings
            </h2>
            <p className="mt-1.5 text-sm text-charcoal-600">
              Update email, phone, WhatsApp, office address, and jurisdiction disclaimers.
            </p>
          </Link>
        </div>
      </div>
    </AdminShell>
  );
}
