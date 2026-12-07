import { NextResponse } from 'next/server';
import { requireAdminPermission } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabaseServer';

export async function GET() {
  const auth = await requireAdminPermission('INDUSTRIES_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const { data } = await supabase.from('industries').select('*').order('display_order');
  return NextResponse.json(
    (data || []).map((i) => ({
      id: i.id,
      slug: i.slug,
      name: i.name,
      summary: i.summary,
      published: i.is_published,
    }))
  );
}

export async function PUT(request) {
  const auth = await requireAdminPermission('INDUSTRIES_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const body = await request.json();
  const { error } = await supabase
    .from('industries')
    .update({
      name: body.name,
      summary: body.summary,
      is_published: Boolean(body.published),
      updated_at: new Date().toISOString(),
    })
    .eq('id', body.id);

  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json({ message: 'Industry updated' });
}
