import { NextResponse } from 'next/server';
import { requireAdminPermission } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabaseServer';

export async function GET() {
  const auth = await requireAdminPermission('SETTINGS_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const { data } = await supabase.from('website_settings').select('*').order('setting_group').order('setting_key');
  return NextResponse.json(
    (data || []).map((s) => ({
      settingKey: s.setting_key,
      settingValue: s.setting_value,
      settingGroup: s.setting_group,
    }))
  );
}

export async function PUT(request) {
  const auth = await requireAdminPermission('SETTINGS_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const updates = await request.json();
  for (const item of updates) {
    if (!item.settingKey) continue;
    await supabase.from('website_settings').upsert(
      {
        setting_key: item.settingKey,
        setting_value: item.settingValue ?? '',
        setting_group: item.settingGroup || 'GENERAL',
        is_public: true,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'setting_key' }
    );
  }
  return NextResponse.json({ message: 'Settings saved' });
}
