import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import SectionHeading from '@/components/ui/SectionHeading';

export const metadata = {
  title: 'Our Approach',
  description:
    'Discover how FORZA Finance & Advisory delivers structured financial consulting, accounting discipline, and regulatory compliance.',
};

const STAGES = [
  {
    number: '01',
    title: 'Diagnostic & Entity Review',
    summary:
      'Every engagement starts with an objective review of your legal structure, historical books, tax registrations, and statutory compliance status.',
    points: [
      'Review of charter documents, registrations, and prior filings',
      'Assessment of chart of accounts and reconciliation hygiene',
      'Identification of immediate statutory or documentation gaps',
    ],
  },
  {
    number: '02',
    title: 'Compliance & Reporting Architecture',
    summary:
      'We establish clear responsibilities, monthly close timelines, and a unified compliance calendar tailored to your jurisdiction.',
    points: [
      'Custom statutory and tax filing calendar',
      'Standardized document handover and approval workflows',
      'Defined management reporting cadence and KPIs',
    ],
  },
  {
    number: '03',
    title: 'Structured Execution & Review',
    summary:
      'Deliverables are prepared with complete working papers and verified through multi-level internal review before submission or release.',
    points: [
      'Reconciled financial statements and schedules',
      'Accurate tax computations and filing documentation',
      'Audit-ready trail of vouchers, resolutions, and filings',
    ],
  },
  {
    number: '04',
    title: 'Ongoing Advisory & Scalability',
    summary:
      'As your business expands across states or international jurisdictions, we adapt your accounting, tax, and governance frameworks accordingly.',
    points: [
      'Periodic advisory check-ins with leadership',
      'Regulatory change impact briefings',
      'Cross-border readiness for USA, UK, UAE, and other markets',
    ],
  },
];

export default function ApproachPage() {
  return (
    <SiteShell>
      <section className="bg-forest-950 text-ivory-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400 mb-4">
            Engagement Methodology
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold max-w-3xl">
            Our Approach to Financial Clarity
          </h1>
          <p className="mt-5 text-base sm:text-lg text-ivory-200/85 max-w-2xl leading-relaxed">
            Dependable financial management is built on process, documentation, and accountability
            — not last-minute fixes.
          </p>
        </div>
      </section>

      <section className="py-20 bg-ivory-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {STAGES.map((stage) => (
            <div
              key={stage.number}
              className="rounded-sm border border-ivory-200 bg-white p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5">
                <span className="font-serif text-4xl font-semibold text-gold-600">
                  {stage.number}
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-950">
                  {stage.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-charcoal-600">
                  {stage.summary}
                </p>
              </div>
              <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-ivory-200 pt-6 lg:pt-0 lg:pl-8 space-y-3.5">
                {stage.points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-forest-800 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-charcoal-700">{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-forest-900 text-ivory-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <SectionHeading
            eyebrow="Next Step"
            title="Begin With a Diagnostic Consultation"
            theme="dark"
          />
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-gold-500 px-6 py-3 text-sm font-semibold text-forest-950 hover:bg-gold-400 shrink-0"
          >
            Book a Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
