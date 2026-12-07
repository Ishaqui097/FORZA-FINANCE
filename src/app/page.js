import Link from 'next/link';
import {
  ArrowRight,
  Landmark,
  BookOpenCheck,
  Building2,
  FileCheck2,
  ShieldCheck,
  Scale,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import SectionHeading from '@/components/ui/SectionHeading';
import IndustryIcon from '@/components/ui/IndustryIcon';
import { SERVICE_CATEGORIES } from '@/lib/catalog';
import { INDUSTRIES } from '@/lib/industries';
import { getPublishedInsights } from '@/lib/publicData';

const ICON_MAP = {
  Landmark,
  BookOpenCheck,
  Building2,
  FileCheck2,
  ShieldCheck,
  Scale,
};

const WHY_FORZA_PILLARS = [
  {
    title: 'Structured Financial Discipline',
    description:
      'Every engagement follows documented workflows, clear working papers, and predictable compliance calendars.',
  },
  {
    title: 'Independent & Objective Counsel',
    description:
      'Advisory grounded in financial accuracy and regulatory respect, free from conflicts of interest.',
  },
  {
    title: 'India-First, Globally Adaptable',
    description:
      'Built for Indian statutory and tax frameworks with configurable readiness for USA, UK, and UAE operations.',
  },
  {
    title: 'Single-Point Accountability',
    description:
      'Coordinated delivery across accounting, taxation, incorporation, and corporate compliance.',
  },
];

const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Diagnostic Assessment',
    description:
      'We evaluate your entity structure, current accounting records, and statutory obligations to establish an accurate baseline.',
  },
  {
    step: '02',
    title: 'Framework & Planning',
    description:
      'We design a tailored compliance calendar, internal control checklist, and reporting cadence aligned with your business goals.',
  },
  {
    step: '03',
    title: 'Disciplined Execution',
    description:
      'Periodic bookkeeping, reconciliations, tax filings, and corporate documentation are delivered with multi-level review.',
  },
  {
    step: '04',
    title: 'Continuous Advisory',
    description:
      'Ongoing management reporting and regulatory monitoring keep leadership informed as your business scales.',
  },
];

export default async function HomePage() {
  const insightsData = await getPublishedInsights();
  const recentInsights = Array.isArray(insightsData) ? insightsData.slice(0, 3) : [];

  return (
    <SiteShell>
      {/* 1. Professional Hero Section */}
      <section className="relative overflow-hidden bg-forest-950 text-ivory-50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,160,89,0.14),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400 mb-5">
              FORZA Finance &amp; Advisory
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] text-ivory-50">
              Financial Clarity. Business Confidence.
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-ivory-200/85 max-w-2xl">
              We help businesses simplify financial management, navigate taxation, maintain
              regulatory compliance, and make informed financial decisions through professional
              advisory and accounting solutions.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold-500 px-7 py-3.5 text-sm font-semibold text-forest-950 transition hover:bg-gold-400"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-ivory-200/35 px-7 py-3.5 text-sm font-semibold text-ivory-50 transition hover:border-gold-400 hover:text-gold-400"
              >
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Introduction to FORZA Finance & Advisory */}
      <section className="py-20 sm:py-24 bg-ivory-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Institutional Perspective"
                title="Built for Enterprises That Value Precision &amp; Trust"
              />
            </div>
            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-charcoal-600">
              <p>
                FORZA Finance &amp; Advisory is an independent financial consulting and advisory
                practice within the FORZA Business Group. We work alongside founders, directors,
                and finance teams to establish dependable accounting systems, disciplined tax
                compliance, and sound corporate governance.
              </p>
              <p>
                Rather than offering fragmented, transactional support, we integrate financial
                accounting, taxation advisory, regulatory compliance, and internal control
                readiness into a cohesive advisory relationship.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-forest-900 hover:text-gold-600 transition-colors"
                >
                  Learn more about FORZA Finance &amp; Advisory
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="editorial-divider" />
      </div>

      {/* 3. Our Core Services */}
      <section className="py-20 sm:py-24 bg-ivory-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Practice Areas"
              title="Our Core Services"
              description="Five dedicated advisory and compliance divisions structured to support every stage of your business lifecycle."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest-900 hover:text-gold-600 shrink-0"
            >
              View all divisions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICE_CATEGORIES.map((category) => {
              const Icon = ICON_MAP[category.iconName] || Landmark;
              return (
                <Link
                  key={category.slug}
                  href={`/services/${category.slug}`}
                  className="group flex flex-col justify-between rounded-sm border border-ivory-200 bg-white p-7 transition hover:border-forest-800/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-forest-50 text-forest-900 mb-5 group-hover:bg-forest-900 group-hover:text-gold-400 transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-forest-950">
                      {category.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
                      {category.summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-ivory-100 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-forest-900 group-hover:text-gold-600">
                    <span>{category.services.length} Specialized Services</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Why Choose FORZA */}
      <section className="py-20 sm:py-24 bg-forest-900 text-ivory-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Standards"
            title="Why Businesses Partner With FORZA"
            description="We combine technical clarity with disciplined execution so leadership can focus on sustainable growth."
            theme="dark"
          />
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
            {WHY_FORZA_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-sm border border-forest-800 bg-forest-950/50 p-7"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="h-6 w-6 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-ivory-50">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ivory-200/80">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Industries We Serve */}
      <section className="py-20 sm:py-24 bg-ivory-100/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Sector Focus"
              title="Industries We Serve"
              description="Tailored financial, taxation, and regulatory support aligned with the operational realities of your sector."
            />
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest-900 hover:text-gold-600 shrink-0"
            >
              Explore all industries <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group rounded-sm border border-ivory-200 bg-white p-6 transition hover:border-gold-500/60"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-forest-50 text-forest-900 group-hover:bg-forest-900 group-hover:text-gold-400 transition-colors">
                      <IndustryIcon name={industry.iconName} className="h-4 w-4" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-forest-950 group-hover:text-forest-800">
                      {industry.name}
                    </h3>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-gold-600 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Approach */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Engagement Methodology"
            title="A Structured Approach to Financial Stewardship"
            description="Clear milestones, documented deliverables, and proactive communication at every step."
            align="center"
          />
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {APPROACH_STEPS.map((item) => (
              <div key={item.step} className="border-t-2 border-gold-500 pt-5">
                <span className="font-serif text-3xl font-semibold text-gold-600">
                  {item.step}
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-forest-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/approach"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest-900 hover:text-gold-600"
            >
              Read about our advisory methodology <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Insights and Financial Resources */}
      <section className="py-20 sm:py-24 bg-white border-t border-ivory-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Knowledge &amp; Briefings"
              title="Insights &amp; Financial Resources"
              description="Practical perspectives on taxation, accounting governance, and regulatory compliance."
            />
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest-900 hover:text-gold-600 shrink-0"
            >
              Visit Insights Hub <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {recentInsights.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {recentInsights.map((post) => (
                <Link
                  key={post.slug}
                  href={`/insights/${post.slug}`}
                  className="group rounded-sm border border-ivory-200 bg-ivory-50/40 p-6 transition hover:border-forest-800/40"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                    {post.categoryName || 'Advisory Briefing'}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-forest-950 group-hover:text-forest-800">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-600 line-clamp-3">
                    {post.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-sm border border-ivory-200 bg-ivory-50/60 p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <FileText className="h-6 w-6 text-gold-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-forest-950">
                    Insights &amp; Regulatory Briefings
                  </h3>
                  <p className="mt-1 text-sm text-charcoal-600">
                    Our editorial team publishes briefings on taxation, GST, accounting standards,
                    and corporate compliance via our CMS.
                  </p>
                </div>
              </div>
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 rounded-sm border border-forest-900 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest-900 hover:bg-forest-900 hover:text-ivory-50 transition shrink-0"
              >
                Explore Insights
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 9. Consultation CTA */}
      <section className="py-20 sm:py-24 bg-forest-950 text-ivory-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
            Start a Conversation
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-ivory-50">
            Ready to Bring Clarity to Your Financial Operations?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ivory-200/80 max-w-2xl mx-auto">
            Connect with FORZA Finance &amp; Advisory to discuss your accounting, taxation,
            incorporation, or regulatory compliance requirements.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold-500 px-8 py-3.5 text-sm font-semibold text-forest-950 hover:bg-gold-400 transition"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
