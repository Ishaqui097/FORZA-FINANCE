import { NextResponse } from 'next/server';
import { requireAdminPermission } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabaseServer';

export async function GET() {
  const auth = await requireAdminPermission('SEO_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const { data } = await supabase.from('seo_metadata').select('*').order('route_path');
  return NextResponse.json(
    (data || []).map((s) => ({
      id: s.id,
      routePath: s.route_path,
      metaTitle: s.meta_title,
      metaDescription: s.meta_description,
      canonicalUrl: s.canonical_url,
      robotsDirective: s.robots_directive,
    }))
  );
}

export async function PUT(request) {
  const auth = await requireAdminPermission('SEO_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const body = await request.json();
  const { error } = await supabase.from('seo_metadata').upsert(
    {
      route_path: body.routePath,
      meta_title: body.metaTitle,
      meta_description: body.metaDescription,
      canonical_url: body.canonicalUrl,
      robots_directive: body.robotsDirective || 'index,follow',
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'route_path' }
  );

  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json({ message: 'SEO saved' });
}
