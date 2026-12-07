'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Inbox,
  Briefcase,
  FileText,
  Building,
  Newspaper,
  Image as ImageIcon,
  Globe,
  Settings,
  Users,
  LogOut,
  Loader2,
} from 'lucide-react';
import { authApi } from '@/lib/api';

const ADMIN_NAV = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/enquiries', label: 'Enquiries & Leads', icon: Inbox },
  { href: '/admin/services', label: 'Services', icon: Briefcase },
  { href: '/admin/service-pages', label: 'Service Pages', icon: FileText },
  { href: '/admin/industries', label: 'Industries', icon: Building },
  { href: '/admin/insights', label: 'Insights / Blog', icon: Newspaper },
  { href: '/admin/media', label: 'Media Assets', icon: ImageIcon },
  { href: '/admin/seo', label: 'SEO Management', icon: Globe },
  { href: '/admin/settings', label: 'Settings & Contact', icon: Settings },
  { href: '/admin/users', label: 'User Management', icon: Users },
];

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    authApi
      .me()
      .then((u) => {
        setUser(u);
        setChecking(false);
      })
      .catch(() => {
        router.replace('/admin/login');
      });
  }, [router]);

  const handleLogout = async () => {
    await authApi.logout().catch(() => {});
    router.replace('/admin/login');
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory-50">
        <div className="flex items-center gap-3 text-forest-900">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span className="text-sm font-medium">Verifying admin session...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-ivory-50 text-charcoal-900">
      <aside className="w-64 shrink-0 bg-forest-950 text-ivory-100 flex flex-col border-r border-forest-800">
        <div className="p-5 border-b border-forest-800">
          <Link href="/" className="block">
            <span className="font-serif text-xl font-semibold text-ivory-50">FORZA</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Admin &amp; CMS Portal
            </span>
          </Link>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm transition ${
                  active
                    ? 'bg-forest-800 text-gold-400 font-semibold'
                    : 'text-ivory-200/80 hover:bg-forest-900 hover:text-ivory-50'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-forest-800 text-xs">
          <p className="font-semibold text-ivory-50 truncate">{user?.fullName}</p>
          <p className="text-gold-400/90 mt-0.5">{user?.role}</p>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-3 inline-flex items-center gap-2 text-ivory-200/75 hover:text-ivory-50"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0 p-6 sm:p-8 overflow-y-auto">{children}</div>
    </div>
  );
}
