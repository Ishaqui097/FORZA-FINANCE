import Link from 'next/link';
import {
  ArrowRight,
  Landmark,
  BookOpenCheck,
  Building2,
  FileCheck2,
  ShieldCheck,
  Scale,
} from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import { SERVICE_CATEGORIES } from '@/lib/catalog';

const ICON_MAP = {
  Landmark,
  BookOpenCheck,
  Building2,
  FileCheck2,
  ShieldCheck,
  Scale,
};

export const metadata = {
  title: 'Services',
  description:
    'Explore FORZA Finance & Advisory services across Taxation, Accounting & Bookkeeping, Business Registration, GST & Regulatory Compliance, Audit & Assurance, and Corporate Compliance.',
};

export default function ServicesOverviewPage() {
  return (
    <SiteShell>
      <section className="bg-forest-950 text-ivory-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400 mb-4">
            Advisory &amp; Compliance Divisions
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold max-w-3xl">
            Five Specialized Practices Under One Roof
          </h1>
          <p className="mt-5 text-base sm:text-lg text-ivory-200/85 max-w-2xl leading-relaxed">
            Each service division operates with dedicated workflows, clear deliverables, and
            jurisdiction-configurable compliance standards.
          </p>
        </div>
      </section>

      <section className="py-20 bg-ivory-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {SERVICE_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.iconName] || Landmark;
            return (
              <div
                key={category.slug}
                className="rounded-sm border border-ivory-200 bg-white p-8 sm:p-10"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 border-b border-ivory-200 pb-6">
                  <div className="flex items-start gap-4 max-w-2xl">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-forest-900 text-gold-400">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="font-serif text-3xl font-semibold text-forest-950">
                        {category.name}
                      </h2>
                      <p className="mt-2 text-sm sm:text-base text-charcoal-600 leading-relaxed">
                        {category.summary}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/services/${category.slug}`}
                    className="inline-flex items-center gap-2 rounded-sm border border-forest-900 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest-900 hover:bg-forest-900 hover:text-ivory-50 transition shrink-0"
                  >
                    Explore Division <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.services.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={`/services/${category.slug}/${srv.slug}`}
                      className="group rounded-sm border border-ivory-200 bg-ivory-50/40 p-4 hover:border-gold-500/60 hover:bg-ivory-50 transition"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-serif text-lg font-semibold text-forest-950 group-hover:text-forest-800">
                          {srv.name}
                        </h3>
                        <ArrowRight className="h-3.5 w-3.5 text-gold-600 transition-transform group-hover:translate-x-1" />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-charcoal-600">
                        {srv.shortDescription}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </SiteShell>
  );
}
