import { NextResponse } from 'next/server';
import { requireAdminPermission } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabaseServer';

export async function GET(request) {
  const auth = await requireAdminPermission('SERVICES_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const { searchParams } = new URL(request.url);
  const serviceId = Number(searchParams.get('serviceId'));
  const { data } = await supabase
    .from('service_pages')
    .select('*')
    .eq('service_id', serviceId)
    .maybeSingle();

  return NextResponse.json({
    heroHeadline: data?.hero_headline || '',
    overview: data?.overview || '',
    howWeHelp: data?.how_we_help || '',
    jurisdictionNote: data?.jurisdiction_note || '',
    published: data?.is_published ?? true,
  });
}

export async function PUT(request) {
  const auth = await requireAdminPermission('SERVICES_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const body = await request.json();
  const { error } = await supabase.from('service_pages').upsert(
    {
      service_id: Number(body.serviceId),
      hero_headline: body.heroHeadline,
      overview: body.overview,
      how_we_help: body.howWeHelp,
      jurisdiction_note: body.jurisdictionNote,
      is_published: body.published ?? true,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'service_id' }
  );

  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json({ message: 'Service page saved' });
}
