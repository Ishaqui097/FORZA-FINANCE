import { NextResponse } from 'next/server';
import { requireAdminPermission } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabaseServer';

export async function GET() {
  const auth = await requireAdminPermission('INSIGHTS_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const [postsRes, catsRes] = await Promise.all([
    supabase
      .from('blog_posts')
      .select('*, category:blog_categories(id, name)')
      .order('updated_at', { ascending: false }),
    supabase.from('blog_categories').select('*').order('name'),
  ]);

  return NextResponse.json({
    posts: (postsRes.data || []).map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      contentMarkdown: p.content_markdown,
      readTimeMinutes: p.read_time_minutes,
      status: p.status,
      category: p.category,
    })),
    categories: catsRes.data || [],
  });
}

export async function POST(request) {
  const auth = await requireAdminPermission('INSIGHTS_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const body = await request.json();
  if (!body.title?.trim() || !body.slug?.trim()) {
    return NextResponse.json({ message: 'Title and slug are required' }, { status: 400 });
  }

  const status = String(body.status || 'DRAFT').toUpperCase();
  const { data, error } = await supabase
    .from('blog_posts')
    .insert({
      title: body.title.trim(),
      slug: body.slug.trim().toLowerCase(),
      excerpt: body.excerpt || '',
      content_markdown: body.contentMarkdown || '',
      read_time_minutes: Number(body.readTimeMinutes || 4),
      status,
      category_id: body.categoryId ? Number(body.categoryId) : null,
      published_at: status === 'PUBLISHED' ? new Date().toISOString() : null,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}

export async function PUT(request) {
  const auth = await requireAdminPermission('INSIGHTS_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const body = await request.json();
  const status = String(body.status || 'DRAFT').toUpperCase();
  const { error } = await supabase
    .from('blog_posts')
    .update({
      title: body.title.trim(),
      slug: body.slug.trim().toLowerCase(),
      excerpt: body.excerpt || '',
      content_markdown: body.contentMarkdown || '',
      read_time_minutes: Number(body.readTimeMinutes || 4),
      status,
      category_id: body.categoryId ? Number(body.categoryId) : null,
      published_at: status === 'PUBLISHED' ? new Date().toISOString() : null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', body.id);

  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json({ message: 'Updated' });
}

export async function DELETE(request) {
  const auth = await requireAdminPermission('INSIGHTS_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get('id'));
  const { error } = await supabase.from('blog_posts').delete().eq('id', id);
  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json({ message: 'Deleted' });
}
