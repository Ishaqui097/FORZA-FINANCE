import { NextResponse } from 'next/server';
import { requireAdminPermission } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabaseServer';

export async function GET() {
  const auth = await requireAdminPermission('MEDIA_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const { data } = await supabase.from('media_assets').select('*').order('created_at', { ascending: false });
  return NextResponse.json(
    (data || []).map((m) => ({
      id: m.id,
      fileName: m.file_name,
      storageUrl: m.storage_url,
      altText: m.alt_text,
    }))
  );
}

export async function POST(request) {
  const auth = await requireAdminPermission('MEDIA_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const body = await request.json();
  const { data, error } = await supabase
    .from('media_assets')
    .insert({
      file_name: body.fileName,
      storage_url: body.storageUrl,
      alt_text: body.altText || '',
    })
    .select()
    .single();

  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}

export async function DELETE(request) {
  const auth = await requireAdminPermission('MEDIA_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get('id'));
  const { error } = await supabase.from('media_assets').delete().eq('id', id);
  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json({ message: 'Deleted' });
}
