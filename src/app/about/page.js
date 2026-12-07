import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import SectionHeading from '@/components/ui/SectionHeading';
import { DEFAULT_SITE_SETTINGS } from '@/lib/catalog';
import { getPublicSettings } from '@/lib/publicData';

export const metadata = {
  title: 'About Us',
  description:
    'Learn about FORZA Finance & Advisory — our mission, vision, values, and structured approach to financial consulting, accounting, and regulatory compliance.',
};

export default async function AboutPage() {
  const remoteSettings = await getPublicSettings();
  const settings = { ...DEFAULT_SITE_SETTINGS, ...remoteSettings };

  let values = [];
  try {
    values = JSON.parse(settings.about_values || '[]');
  } catch {
    values = [];
  }

  let leadership = [];
  if (settings.leadership_section_enabled === 'true' && settings.leadership_profiles) {
    try {
      leadership = JSON.parse(settings.leadership_profiles);
    } catch {
      leadership = [];
    }
  }

  return (
    <SiteShell>
      {/* Hero */}
      <section className="bg-forest-950 text-ivory-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400 mb-4">
            About FORZA Finance &amp; Advisory
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold max-w-3xl leading-tight">
            Independent Financial Advisory Built on Clarity &amp; Discipline
          </h1>
          <p className="mt-5 text-base sm:text-lg text-ivory-200/85 max-w-2xl leading-relaxed">
            {settings.about_overview}
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-ivory-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-sm border border-ivory-200 bg-white p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Our Mission
            </p>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
              Enabling Confident Financial Decisions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-600">
              {settings.about_mission}
            </p>
          </div>
          <div className="rounded-sm border border-ivory-200 bg-white p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Our Vision
            </p>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
              A Trusted Advisory Partner Across Markets
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-600">
              {settings.about_vision}
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      {values.length > 0 && (
        <section className="py-20 bg-white border-t border-ivory-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Principles"
              title="Our Core Values"
              description="The standards that guide every engagement, working paper, and client recommendation."
            />
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-7">
              {values.map((val, idx) => (
                <div
                  key={idx}
                  className="rounded-sm border border-ivory-200 bg-ivory-50/50 p-7 flex items-start gap-4"
                >
                  <CheckCircle2 className="h-5 w-5 text-gold-600 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-forest-950">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                      {val.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Expertise & Approach */}
      <section className="py-20 bg-ivory-100/60 border-t border-ivory-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <SectionHeading
              eyebrow="Practice Scope"
              title="Our Expertise"
              description="Six integrated advisory and compliance divisions covering taxation, financial accounting, business incorporation, GST, audit readiness, and corporate governance."
            />
            <div className="mt-6">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest-900 hover:text-gold-600"
              >
                Explore our six service divisions <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Methodology"
              title="Our Approach"
              description="We pair diagnostic clarity with structured compliance calendars, ensuring financial records remain audit-ready and leadership stays informed."
            />
            <div className="mt-6">
              <Link
                href="/approach"
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest-900 hover:text-gold-600"
              >
                See our four-stage methodology <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Optional Verified Leadership Section (only renders when explicitly enabled & populated in CMS) */}
      {leadership.length > 0 && (
        <section className="py-20 bg-white border-t border-ivory-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Governance" title="Leadership" />
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {leadership.map((person, idx) => (
                <div key={idx} className="rounded-sm border border-ivory-200 p-6">
                  <h3 className="font-serif text-2xl font-semibold text-forest-950">
                    {person.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-600 mt-1">
                    {person.role}
                  </p>
                  {person.bio && (
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
                      {person.bio}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-forest-900 text-ivory-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl font-semibold">
              Discuss Your Financial &amp; Compliance Needs
            </h2>
            <p className="mt-2 text-sm text-ivory-200/80">
              Primary Jurisdiction: {settings.primary_jurisdiction} &bull; Configurable for
              international operations.
            </p>
          </div>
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
