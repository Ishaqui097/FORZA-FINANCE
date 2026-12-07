import Link from 'next/link';
import { FileText, ArrowRight } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import { getPublishedInsights } from '@/lib/publicData';

export const metadata = {
  title: 'Insights & Financial Resources',
  description:
    'Articles, regulatory briefings, and financial guidance from FORZA Finance & Advisory.',
};

export default async function InsightsPage() {
  const posts = await getPublishedInsights();

  return (
    <SiteShell>
      <section className="bg-forest-950 text-ivory-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400 mb-4">
            Knowledge Hub
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold max-w-3xl">
            Insights &amp; Financial Resources
          </h1>
          <p className="mt-5 text-base sm:text-lg text-ivory-200/85 max-w-2xl leading-relaxed">
            Structured briefings on corporate taxation, GST compliance, financial accounting, and
            entity governance.
          </p>
        </div>
      </section>

      <section className="py-20 bg-ivory-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {Array.isArray(posts) && posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/insights/${post.slug}`}
                  className="group flex flex-col justify-between rounded-sm border border-ivory-200 bg-white p-7 transition hover:border-forest-800/40 hover:shadow-md"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                      {post.categoryName || 'Advisory Briefing'}
                    </p>
                    <h2 className="mt-2 font-serif text-2xl font-semibold text-forest-950 group-hover:text-forest-800">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-600 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-ivory-100 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-forest-900">
                    <span>{post.readTimeMinutes || 4} min read</span>
                    <ArrowRight className="h-4 w-4 text-gold-600 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-sm border border-ivory-200 bg-white p-12 text-center max-w-2xl mx-auto">
              <FileText className="h-10 w-10 text-gold-600 mx-auto mb-4" />
              <h2 className="font-serif text-2xl font-semibold text-forest-950">
                No Published Briefings Yet
              </h2>
              <p className="mt-2 text-sm text-charcoal-600 leading-relaxed">
                Insights and regulatory articles published through the FORZA Admin CMS will
                appear here automatically.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-sm bg-forest-900 px-6 py-3 text-sm font-semibold text-ivory-50 hover:bg-forest-800"
              >
                Speak With an Advisor <ArrowRight className="h-4 w-4 text-gold-400" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}

