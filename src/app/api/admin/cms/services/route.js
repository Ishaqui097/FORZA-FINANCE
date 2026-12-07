import { NextResponse } from 'next/server';
import { requireAdminPermission } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabaseServer';

export async function GET() {
  const auth = await requireAdminPermission('SERVICES_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const [cats, srvs] = await Promise.all([
    supabase.from('service_categories').select('*').order('display_order'),
    supabase.from('services').select('*, category:service_categories(id, name)').order('category_id').order('display_order'),
  ]);

  return NextResponse.json({
    categories: cats.data || [],
    services: (srvs.data || []).map((s) => ({
      id: s.id,
      slug: s.slug,
      name: s.name,
      shortDescription: s.short_description,
      published: s.is_published,
      category: s.category,
    })),
  });
}

export async function PUT(request) {
  const auth = await requireAdminPermission('SERVICES_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const body = await request.json();
  const { id, published, name, shortDescription } = body;
  const updates = { updated_at: new Date().toISOString() };
  if (published !== undefined) updates.is_published = Boolean(published);
  if (name !== undefined) updates.name = name;
  if (shortDescription !== undefined) updates.short_description = shortDescription;

  const { error } = await supabase.from('services').update(updates).eq('id', id);
  if (error) return NextResponse.json({ message: error.message }, { status: 500 });

  return NextResponse.json({ message: 'Service updated' });
}
