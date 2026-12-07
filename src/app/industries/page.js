import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import IndustryIcon from '@/components/ui/IndustryIcon';
import { INDUSTRIES } from '@/lib/industries';

export const metadata = {
  title: 'Industries We Serve',
  description:
    'Industry-specific financial accounting, taxation, GST compliance, and corporate advisory across Healthcare & Life Sciences, Technology, Supply Chain & Manufacturing, Energy, Oil & Gas, Telecom & Media, and Automotive & Transportation.',
};

export default function IndustriesOverviewPage() {
  return (
    <SiteShell>
      <section className="bg-forest-950 text-ivory-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400 mb-4">
            Sector Expertise
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold max-w-3xl">
            Industries We Serve
          </h1>
          <p className="mt-5 text-base sm:text-lg text-ivory-200/85 max-w-2xl leading-relaxed">
            Every sector carries distinct revenue models, cost structures, and statutory compliance
            cycles. Explore how our advisory divisions align with your industry.
          </p>
        </div>
      </section>

      <section className="py-20 bg-ivory-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {INDUSTRIES.map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="group flex flex-col justify-between rounded-sm border border-ivory-200 bg-white p-7 transition hover:border-forest-800/40 hover:shadow-md"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-forest-50 text-forest-900 mb-5 group-hover:bg-forest-900 group-hover:text-gold-400 transition-colors">
                  <IndustryIcon name={industry.iconName} className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-2xl font-semibold text-forest-950 group-hover:text-forest-800">
                  {industry.name}
                </h2>
              </div>
              <div className="mt-6 pt-4 border-t border-ivory-100 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-forest-900 group-hover:text-gold-600">
                <span>Explore Sector Advisory</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
