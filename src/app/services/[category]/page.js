import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ChevronRight } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import EnquiryForm from '@/components/forms/EnquiryForm';
import { SERVICE_CATEGORIES, getCategoryBySlug } from '@/lib/catalog';

export async function generateStaticParams() {
  return SERVICE_CATEGORIES.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) return { title: 'Service Division' };
  return {
    title: category.name,
    description: category.summary,
  };
}

export default async function ServiceCategoryPage({ params }) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  return (
    <SiteShell>
      {/* Hero */}
      <section className="bg-forest-950 text-ivory-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-ivory-200/70 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-gold-400">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/services" className="hover:text-gold-400">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-gold-400">{category.name}</span>
          </nav>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold max-w-3xl">
            {category.name}
          </h1>
          <p className="mt-4 text-lg text-gold-400 font-serif">{category.tagline}</p>
          <p className="mt-4 text-base text-ivory-200/85 max-w-2xl leading-relaxed">
            {category.summary}
          </p>
        </div>
      </section>

      {/* Sub-services Grid */}
      <section className="py-20 bg-ivory-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
              Dedicated Capabilities
            </p>
            <h2 className="font-serif text-3xl font-semibold text-forest-950">
              Services Within {category.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.services.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${category.slug}/${srv.slug}`}
                className={`group flex flex-col justify-between rounded-sm border bg-white p-7 transition hover:border-forest-800/40 hover:shadow-md ${
                  srv.isHighlighted
                    ? 'border-gold-500/70 ring-1 ring-gold-500/20'
                    : 'border-ivory-200'
                }`}
              >
                <div>
                  {srv.isHighlighted && (
                    <span className="inline-block mb-3 rounded-sm bg-gold-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-600">
                      {srv.highlightLabel || 'Key Deliverable'}
                    </span>
                  )}
                  <h3 className="font-serif text-2xl font-semibold text-forest-950 group-hover:text-forest-800">
                    {srv.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
                    {srv.shortDescription}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-ivory-100 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-forest-900 group-hover:text-gold-600">
                  <span>View Service Details</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Division Enquiry */}
      <section className="py-20 bg-white border-t border-ivory-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <EnquiryForm
            enquiryType="SERVICE"
            defaultService={category.name}
            sourcePage={`/services/${category.slug}`}
            heading={`Enquire About ${category.name}`}
            subheading="Share your scope and jurisdiction. Our team will respond with a structured engagement outline."
          />
        </div>
      </section>
    </SiteShell>
  );
}
