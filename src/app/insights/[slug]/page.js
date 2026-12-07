import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import EnquiryForm from '@/components/forms/EnquiryForm';
import { getPublishedInsightBySlug } from '@/lib/publicData';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPublishedInsightBySlug(slug);
  if (!post) return { title: 'Insight' };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function InsightDetailPage({ params }) {
  const { slug } = await params;
  const post = await getPublishedInsightBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <SiteShell>
      <section className="bg-forest-950 text-ivory-50 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav
            className="flex items-center gap-2 text-xs text-ivory-200/70 mb-6"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-gold-400">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/insights" className="hover:text-gold-400">
              Insights
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-gold-400 truncate">{post.title}</span>
          </nav>

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            {post.categoryName || 'Advisory Briefing'}
          </p>
          <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-ivory-200/75">
            {post.readTimeMinutes || 4} min read
          </p>
        </div>
      </section>

      <section className="py-16 bg-ivory-50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <article className="rounded-sm border border-ivory-200 bg-white p-8 sm:p-12 prose max-w-none text-charcoal-700 leading-relaxed whitespace-pre-line">
            {post.contentMarkdown}
          </article>

          <div className="mt-14">
            <EnquiryForm
              enquiryType="CONSULTATION"
              sourcePage={`/insights/${post.slug}`}
              heading="Have Questions About This Topic?"
              subheading="Connect with our advisory team to discuss how this applies to your business."
            />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
