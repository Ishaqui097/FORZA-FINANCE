'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, ChevronDown, Calendar, FileText } from 'lucide-react';

export default function LegalDocumentLayout({
  title,
  intro,
  effectiveDate,
  lastUpdated,
  sections = [],
  breadcrumbLabel,
  children,
}) {
  const [tocOpen, setTocOpen] = useState(false);

  return (
    <>
      {/* Hero / Introduction */}
      <section className="bg-forest-950 text-ivory-50 py-16 sm:py-20 border-b border-forest-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            className="flex items-center gap-2 text-xs text-ivory-200/70 mb-6"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-gold-400 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-ivory-200/70">Legal</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-gold-400">{breadcrumbLabel || title}</span>
          </nav>

          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400 mb-3">
            Legal &amp; Governance
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold max-w-3xl leading-tight">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-ivory-200/85 max-w-3xl leading-relaxed">
            {intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-ivory-200/80 border-t border-forest-800 pt-5">
            <div className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gold-400" />
              <span>
                <strong className="font-semibold text-ivory-50">Effective Date:</strong>{' '}
                {effectiveDate}
              </span>
            </div>
            <div className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4 text-gold-400" />
              <span>
                <strong className="font-semibold text-ivory-50">Last Updated:</strong>{' '}
                {lastUpdated}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Legal Body */}
      <section className="py-14 sm:py-20 bg-ivory-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Mobile Expandable Table of Contents */}
          <div className="lg:hidden">
            <div className="rounded-sm border border-ivory-200 bg-white">
              <button
                type="button"
                onClick={() => setTocOpen((prev) => !prev)}
                aria-expanded={tocOpen}
                className="flex w-full items-center justify-between px-5 py-4 text-left"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-forest-950">
                  Table of Contents ({sections.length} Sections)
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-gold-600 transition-transform ${
                    tocOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {tocOpen && (
                <nav
                  aria-label="Legal Table of Contents"
                  className="border-t border-ivory-200 px-5 py-4 max-h-80 overflow-y-auto"
                >
                  <ol className="space-y-2.5 text-sm">
                    {sections.map((sec) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          onClick={() => setTocOpen(false)}
                          className="block text-charcoal-700 hover:text-forest-900 hover:underline underline-offset-4"
                        >
                          {sec.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
            </div>
          </div>

          {/* Desktop Sticky Table of Contents */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28">
            <div className="rounded-sm border border-ivory-200 bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600 mb-4">
                Table of Contents
              </p>
              <nav aria-label="Legal Table of Contents">
                <ol className="space-y-2 text-sm max-h-[65vh] overflow-y-auto pr-2">
                  {sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="block py-0.5 text-charcoal-700 hover:text-forest-900 hover:translate-x-0.5 transition-all"
                      >
                        {sec.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>

          {/* Legal Content Card */}
          <article className="lg:col-span-8 rounded-sm border border-ivory-200 bg-white p-6 sm:p-10 shadow-sm space-y-10">
            {children}
          </article>
        </div>
      </section>
    </>
  );
}
