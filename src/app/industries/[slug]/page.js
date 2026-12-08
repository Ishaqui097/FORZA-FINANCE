import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, AlertTriangle, ArrowRight, CheckCircle2, ClipboardList, Layers } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import IndustryIcon from '@/components/ui/IndustryIcon';
import FaqAccordion from '@/components/ui/FaqAccordion';
import EnquiryForm from '@/components/forms/EnquiryForm';
import { INDUSTRIES, getIndustryBySlug } from '@/lib/industries';
import { getIndustryPageContent } from '@/lib/publicData';

export async function generateStaticParams() {
  return INDUSTRIES.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return { title: 'Industry' };
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return {
    title: `${industry.name} Financial, Accounting & Tax Advisory`,
    description: industry.summary,
    alternates: {
      canonical: `${siteUrl}/industries/${industry.slug}`,
    },
    openGraph: {
      title: `${industry.name} | FORZA Financial Services`,
      description: industry.summary,
      url: `${siteUrl}/industries/${industry.slug}`,
    },
  };
}

export default async function IndustryDetailPage({ params }) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) {
    notFound();
  }

  const remote = await getIndustryPageContent(slug);
  const challenges = remote?.challenges?.length ? remote.challenges : industry.challenges;
  const complianceNotes = remote?.complianceNotes || industry.complianceNotes;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${industry.name} Financial & Advisory Services`,
    description: industry.summary,
    provider: {
      '@type': 'ProfessionalService',
      name: 'FORZA Financial Services',
      url: siteUrl,
    },
    areaServed: 'India',
    url: `${siteUrl}/industries/${industry.slug}`,
  };

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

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
            <Link href="/industries" className="hover:text-gold-400">
              Industries
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-gold-400">{industry.name}</span>
          </nav>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-forest-800 text-gold-400">
              <IndustryIcon name={industry.iconName} className="h-5 w-5" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Industry Advisory
            </p>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold max-w-3xl">
            {remote?.heroHeadline || industry.name}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-ivory-200/85 max-w-3xl leading-relaxed">
            {remote?.overview || industry.overview}
          </p>
        </div>
      </section>

      {/* Main Content + Enquiry */}
      <section className="py-20 bg-ivory-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-14">
            {/* Key Financial & Operational Challenges */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
                Sector Realities
              </p>
              <h2 className="font-serif text-3xl font-semibold text-forest-950 mb-5">
                Key Financial &amp; Operational Challenges
              </h2>
              <ul className="space-y-4">
                {challenges.map((ch, idx) => (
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

            {/* Relevant Business Requirements */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
                Operational Priorities
              </p>
              <h2 className="font-serif text-3xl font-semibold text-forest-950 mb-5">
                Relevant Business Requirements
              </h2>
              <ul className="space-y-3.5">
                {industry.businessRequirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <ClipboardList className="h-5 w-5 text-forest-800 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
                      {req}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industry-Specific Use Cases */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
                Practical Application
              </p>
              <h2 className="font-serif text-3xl font-semibold text-forest-950 mb-5">
                Industry Use Cases
              </h2>
              <div className="space-y-3.5">
                {industry.useCases.map((uc, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-sm border border-ivory-200 bg-white p-5"
                  >
                    <Layers className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
                      {uc}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Relevant Services */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
                Mapped Capabilities
              </p>
              <h2 className="font-serif text-3xl font-semibold text-forest-950 mb-5">
                FORZA Services for {industry.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {industry.relevantServices.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.category}/${srv.slug}`}
                    className="group flex items-center justify-between rounded-sm border border-ivory-200 bg-white p-5 hover:border-forest-800/40"
                  >
                    <span className="font-serif text-xl font-semibold text-forest-950 group-hover:text-forest-800">
                      {srv.name}
                    </span>
                    <ArrowRight className="h-4 w-4 text-gold-600 transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Relevant Deliverables */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
                Tangible Outputs
              </p>
              <h2 className="font-serif text-3xl font-semibold text-forest-950 mb-5">
                Relevant Service Deliverables
              </h2>
              <ul className="space-y-3">
                {industry.deliverables.map((del, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-forest-800 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-charcoal-700">{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Compliance Considerations */}
            <div className="rounded-sm border border-gold-500/40 bg-gold-100/40 p-5 text-xs sm:text-sm leading-relaxed text-charcoal-700">
              <strong className="font-semibold text-forest-950">
                Compliance Considerations:{' '}
              </strong>
              {complianceNotes}
            </div>

            {/* FAQs */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
                Questions &amp; Answers
              </p>
              <h2 className="font-serif text-3xl font-semibold text-forest-950 mb-5">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={industry.faqs} />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              <EnquiryForm
                enquiryType="CONSULTATION"
                sourcePage={`/industries/${industry.slug}`}
                heading={`Advisory for ${industry.name}`}
                subheading="Request a confidential consultation tailored to your sector."
                compact
              />

              <div className="rounded-sm border border-ivory-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600 mb-3">
                  Explore Other Industries
                </p>
                <ul className="space-y-2.5">
                  {INDUSTRIES.filter((i) => i.slug !== industry.slug).map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/industries/${other.slug}`}
                        className="flex items-center justify-between text-sm text-charcoal-700 hover:text-forest-900"
                      >
                        <span>{other.name}</span>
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
