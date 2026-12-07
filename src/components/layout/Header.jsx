'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '@/lib/catalog';
import { INDUSTRIES } from '@/lib/industries';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services', dropdown: 'services' },
  { href: '/industries', label: 'Industries', dropdown: 'industries' },
  { href: '/approach', label: 'Our Approach' },
  { href: '/insights', label: 'Insights' },
  { href: '/contact', label: 'Contact Us' },
];

export default function Header() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-ivory-200 bg-ivory-50/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-20">
        {/* Brand Mark */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-forest-900 text-gold-400 font-serif text-xl font-bold tracking-wider">
            F
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-lg sm:text-xl font-semibold tracking-wide text-forest-950">
              FORZA
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-600">
              Finance &amp; Advisory
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname?.startsWith(item.href);

            if (item.dropdown === 'services') {
              const isOpen = openDropdown === 'services';
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown('services')}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : 'services')}
                    aria-expanded={isOpen}
                    className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-forest-900 font-semibold'
                        : 'text-charcoal-700 hover:text-forest-900'
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isOpen ? 'rotate-180 text-gold-600' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[780px]">
                      <div className="rounded-sm border border-ivory-200 bg-white p-6 shadow-xl">
                        <div className="flex items-center justify-between border-b border-ivory-200 pb-3 mb-4">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-600">
                              Advisory &amp; Compliance Practices
                            </p>
                            <p className="text-sm text-charcoal-600">
                              Five dedicated service divisions tailored to business needs.
                            </p>
                          </div>
                          <Link
                            href="/services"
                            onClick={() => setOpenDropdown(null)}
                            className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-forest-900 hover:text-gold-600"
                          >
                            All Services <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          {SERVICE_CATEGORIES.map((cat) => (
                            <Link
                              key={cat.slug}
                              href={`/services/${cat.slug}`}
                              onClick={() => setOpenDropdown(null)}
                              className="group rounded-sm border border-transparent p-3 transition hover:border-ivory-200 hover:bg-ivory-50"
                            >
                              <p className="font-serif text-lg font-semibold text-forest-950 group-hover:text-forest-800">
                                {cat.name}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-charcoal-600 line-clamp-2">
                                {cat.tagline}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.dropdown === 'industries') {
              const isOpen = openDropdown === 'industries';
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown('industries')}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : 'industries')}
                    aria-expanded={isOpen}
                    className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-forest-900 font-semibold'
                        : 'text-charcoal-700 hover:text-forest-900'
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isOpen ? 'rotate-180 text-gold-600' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[780px]">
                      <div className="rounded-sm border border-ivory-200 bg-white p-6 shadow-xl">
                        <div className="flex items-center justify-between border-b border-ivory-200 pb-3 mb-4">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-600">
                              Sector Focus
                            </p>
                            <p className="text-sm text-charcoal-600">
                              Seven core industries supported by FORZA Finance &amp; Advisory.
                            </p>
                          </div>
                          <Link
                            href="/industries"
                            onClick={() => setOpenDropdown(null)}
                            className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-forest-900 hover:text-gold-600"
                          >
                            All Industries <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {INDUSTRIES.map((ind) => (
                            <Link
                              key={ind.slug}
                              href={`/industries/${ind.slug}`}
                              onClick={() => setOpenDropdown(null)}
                              className="group rounded-sm border border-transparent p-3 transition hover:border-ivory-200 hover:bg-ivory-50"
                            >
                              <p className="font-serif text-lg font-semibold text-forest-950 group-hover:text-forest-800">
                                {ind.name}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-forest-900 font-semibold border-b-2 border-gold-500 pb-0.5'
                    : 'text-charcoal-700 hover:text-forest-900'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Primary Header CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="rounded-sm bg-forest-900 px-5 py-2.5 text-sm font-semibold text-ivory-50 transition hover:bg-forest-800"
          >
            Book a Consultation
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden rounded-sm p-2 text-forest-950 hover:bg-ivory-100"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-ivory-200 bg-white px-4 py-5 space-y-3">
          {NAV_LINKS.map((item) => {
            if (item.dropdown === 'services') {
              const isOpen = mobileSection === 'services';
              return (
                <div key={item.href} className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setMobileSection(isOpen ? null : 'services')}
                    className="flex w-full items-center justify-between py-2 text-base font-medium text-forest-950"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pl-3 space-y-2 border-l border-gold-400">
                      <Link
                        href="/services"
                        onClick={() => setMobileOpen(false)}
                        className="block py-1 text-sm font-semibold text-forest-900"
                      >
                        All Service Divisions
                      </Link>
                      {SERVICE_CATEGORIES.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/services/${cat.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1 text-sm text-charcoal-700"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            if (item.dropdown === 'industries') {
              const isOpen = mobileSection === 'industries';
              return (
                <div key={item.href} className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setMobileSection(isOpen ? null : 'industries')}
                    className="flex w-full items-center justify-between py-2 text-base font-medium text-forest-950"
                  >
                    <span>Industries</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pl-3 space-y-2 border-l border-gold-400">
                      <Link
                        href="/industries"
                        onClick={() => setMobileOpen(false)}
                        className="block py-1 text-sm font-semibold text-forest-900"
                      >
                        All Industries
                      </Link>
                      {INDUSTRIES.map((ind) => (
                        <Link
                          key={ind.slug}
                          href={`/industries/${ind.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1 text-sm text-charcoal-700"
                        >
                          {ind.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-base font-medium text-forest-950"
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-3 block w-full rounded-sm bg-forest-900 px-5 py-3 text-center text-sm font-semibold text-ivory-50"
          >
            Book a Consultation
          </Link>
        </div>
      )}
    </header>
  );
}
