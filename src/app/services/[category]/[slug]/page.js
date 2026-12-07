import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import FaqAccordion from '@/components/ui/FaqAccordion';
import EnquiryForm from '@/components/forms/EnquiryForm';
import {
  SERVICE_CATEGORIES,
  getServiceBySlugs,
  buildDefaultServicePageContent,
} from '@/lib/catalog';
import { getServicePageContent } from '@/lib/publicData';

export async function generateStaticParams() {
  const params = [];
  for (const cat of SERVICE_CATEGORIES) {
    for (const srv of cat.services) {
      params.push({ category: cat.slug, slug: srv.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }) {
  const { category: categorySlug, slug: serviceSlug } = await params;
  const match = getServiceBySlugs(categorySlug, serviceSlug);
  if (!match) return { title: 'Service' };
  return {
    title: `${match.service.name} | ${match.category.name}`,
    description: match.service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }) {
  const { category: categorySlug, slug: serviceSlug } = await params;
  const match = getServiceBySlugs(categorySlug, serviceSlug);

  if (!match) {
    notFound();
  }

  const { category, service } = match;
  const remote = await getServicePageContent(categorySlug, serviceSlug);
  const defaults = buildDefaultServicePageContent(category, service);

  const content = {
    heroHeadline: remote?.heroHeadline || defaults.heroHeadline,
    overview: remote?.overview || defaults.overview,
    challenges: remote?.challenges?.length ? remote.challenges : defaults.challenges,
    howWeHelp: remote?.howWeHelp || defaults.howWeHelp,
    engagementProcess: remote?.engagementProcess?.length
      ? remote.engagementProcess
      : defaults.engagementProcess,
    deliverables: remote?.deliverables?.length ? remote.deliverables : defaults.deliverables,
    faqs: remote?.faqs?.length ? remote.faqs : defaults.faqs,
    jurisdictionNote: remote?.jurisdictionNote || defaults.jurisdictionNote,
  };

  const siblingServices = category.services.filter((s) => s.slug !== service.slug);

  return (
    <SiteShell>
      {/* Hero */}
      <section className="bg-forest-950 text-ivory-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            className="flex flex-wrap items-center gap-2 text-xs text-ivory-200/70 mb-6"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-gold-400">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/services" className="hover:text-gold-400">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href={`/services/${category.slug}`} className="hover:text-gold-400">
              {category.name}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-gold-400">{service.name}</span>
          </nav>

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400 mb-3">
            {category.name}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold max-w-3xl">
            {content.heroHeadline}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-ivory-200/85 max-w-3xl leading-relaxed">
            {content.overview}
          </p>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry */}
      <section className="py-20 bg-ivory-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-14">
            {/* Business Challenges */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
                Common Challenges
              </p>
              <h2 className="font-serif text-3xl font-semibold text-forest-950 mb-5">
                Where Businesses Encounter Friction
              </h2>
              <ul className="space-y-4">
                {content.challenges.map((ch, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-sm border border-ivory-200 bg-white p-5"
                  >
                    <AlertTriangle className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
                      {ch}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How FORZA Helps */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
                Advisory Support
              </p>
              <h2 className="font-serif text-3xl font-semibold text-forest-950 mb-4">
                How FORZA Finance &amp; Advisory Helps
              </h2>
              <p className="text-base leading-relaxed text-charcoal-600">
                {content.howWeHelp}
              </p>
            </div>

            {/* Engagement Process */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
                Delivery Workflow
              </p>
              <h2 className="font-serif text-3xl font-semibold text-forest-950 mb-6">
                Our Engagement Process
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {content.engagementProcess.map((proc, idx) => (
                  <div
                    key={idx}
                    className="rounded-sm border border-ivory-200 bg-white p-6"
                  >
                    <span className="font-serif text-2xl font-semibold text-gold-600">
                      {proc.step || `0${idx + 1}`}
                    </span>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-forest-950">
                      {proc.title}
                    </h3>
                    <p className="mt-2 text-sm text-charcoal-600 leading-relaxed">
                      {proc.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
                Tangible Outputs
              </p>
              <h2 className="font-serif text-3xl font-semibold text-forest-950 mb-5">
                Key Deliverables
              </h2>
              <ul className="space-y-3">
                {content.deliverables.map((del, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-forest-800 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-charcoal-700">{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Jurisdiction Note */}
            <div className="rounded-sm border border-gold-500/40 bg-gold-100/40 p-5 text-xs sm:text-sm leading-relaxed text-charcoal-700">
              <strong className="font-semibold text-forest-950">
                Jurisdiction &amp; Authorization Note:{' '}
              </strong>
              {content.jurisdictionNote}
            </div>

            {/* FAQs */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
                Questions &amp; Answers
              </p>
              <h2 className="font-serif text-3xl font-semibold text-forest-950 mb-5">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={content.faqs} />
            </div>
          </div>

          {/* Right Column: Service Enquiry Form */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              <EnquiryForm
                enquiryType="SERVICE"
                defaultService={service.name}
                sourcePage={`/services/${category.slug}/${service.slug}`}
                heading={`Enquire: ${service.name}`}
                subheading="Tell us about your business and timeline to schedule an initial discussion."
                compact
              />

              <div className="rounded-sm border border-ivory-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600 mb-3">
                  Related Services in {category.shortName}
                </p>
                <ul className="space-y-2.5">
                  {siblingServices.map((sib) => (
                    <li key={sib.slug}>
                      <Link
                        href={`/services/${category.slug}/${sib.slug}`}
                        className="flex items-center justify-between text-sm text-charcoal-700 hover:text-forest-900"
                      >
                        <span>{sib.name}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-gold-600" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

