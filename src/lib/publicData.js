import { getSupabaseAdmin } from './supabaseServer';

/**
 * Server-only data loaders for public SSR/ISR pages.
 * Falls back gracefully to null/empty when Supabase env vars are not yet set.
 */
export async function getPublicSettings() {
  const supabase = getSupabaseAdmin();
  if (!supabase) return {};
  try {
    const { data } = await supabase
      .from('website_settings')
      .select('setting_key, setting_value')
      .eq('is_public', true);
    const map = {};
    for (const row of data || []) {
      map[row.setting_key] = row.setting_value;
    }
    return map;
  } catch {
    return {};
  }
}

export async function getServicePageContent(categorySlug, serviceSlug) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return null;
  try {
    const { data: cat } = await supabase
      .from('service_categories')
      .select('id')
      .eq('slug', categorySlug)
      .eq('is_published', true)
      .maybeSingle();
    if (!cat) return null;

    const { data: srv } = await supabase
      .from('services')
      .select('id')
      .eq('category_id', cat.id)
      .eq('slug', serviceSlug)
      .eq('is_published', true)
      .maybeSingle();
    if (!srv) return null;

    const { data: page } = await supabase
      .from('service_pages')
      .select('*')
      .eq('service_id', srv.id)
      .eq('is_published', true)
      .maybeSingle();
    if (!page) return null;

    return {
      heroHeadline: page.hero_headline,
      overview: page.overview,
      challenges: Array.isArray(page.challenges_json) ? page.challenges_json : [],
      howWeHelp: page.how_we_help,
      engagementProcess: Array.isArray(page.engagement_process_json) ? page.engagement_process_json : [],
      deliverables: Array.isArray(page.deliverables_json) ? page.deliverables_json : [],
      faqs: Array.isArray(page.faqs_json) ? page.faqs_json : [],
      jurisdictionNote: page.jurisdiction_note,
    };
  } catch {
    return null;
  }
}

export async function getIndustryPageContent(slug) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return null;
  try {
    const { data: ind } = await supabase
      .from('industries')
      .select('id, name, summary')
      .eq('slug', slug)
      .eq('is_published', true)
      .maybeSingle();
    if (!ind) return null;

    const { data: page } = await supabase
      .from('industry_pages')
      .select('*')
      .eq('industry_id', ind.id)
      .eq('is_published', true)
      .maybeSingle();

    return {
      heroHeadline: page?.hero_headline || ind.name,
      overview: page?.overview || ind.summary,
      challenges: Array.isArray(page?.challenges_json) ? page.challenges_json : [],
      complianceNotes: page?.compliance_notes || null,
    };
  } catch {
    return null;
  }
}

export async function getPublishedInsights() {
  const supabase = getSupabaseAdmin();
  if (!supabase) return [];
  try {
    const { data } = await supabase
      .from('blog_posts')
      .select('id, slug, title, excerpt, content_markdown, cover_image_url, read_time_minutes, published_at, category:blog_categories(name)')
      .eq('status', 'PUBLISHED')
      .order('published_at', { ascending: false });

    return (data || []).map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      contentMarkdown: p.content_markdown,
      coverImageUrl: p.cover_image_url,
      readTimeMinutes: p.read_time_minutes,
      publishedAt: p.published_at,
      categoryName: p.category?.name || null,
    }));
  } catch {
    return [];
  }
}

export async function getPublishedInsightBySlug(slug) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return null;
  try {
    const { data } = await supabase
      .from('blog_posts')
      .select('id, slug, title, excerpt, content_markdown, cover_image_url, read_time_minutes, published_at, category:blog_categories(name)')
      .eq('slug', slug)
      .eq('status', 'PUBLISHED')
      .maybeSingle();

    if (!data) return null;
    return {
      id: data.id,
      slug: data.slug,
      title: data.title,
      excerpt: data.excerpt,
      contentMarkdown: data.content_markdown,
      coverImageUrl: data.cover_image_url,
      readTimeMinutes: data.read_time_minutes,
      publishedAt: data.published_at,
      categoryName: data.category?.name || null,
    };
  } catch {
    return null;
  }
}
