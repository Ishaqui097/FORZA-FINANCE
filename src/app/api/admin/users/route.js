import { NextResponse } from 'next/server';
import { hashPassword, requireAdminPermission } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabaseServer';

export async function GET() {
  const auth = await requireAdminPermission(null);
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  if (
    !auth.session.permissions.includes('USERS_MANAGE') &&
    !auth.session.permissions.includes('ENQUIRIES_MANAGE')
  ) {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const { data } = await supabase
    .from('admin_users')
    .select('id, full_name, email, role, is_active, last_login_at')
    .order('id');

  return NextResponse.json(
    (data || []).map((u) => ({
      id: u.id,
      fullName: u.full_name,
      email: u.email,
      role: u.role,
      active: u.is_active,
      lastLoginAt: u.last_login_at,
    }))
  );
}

export async function POST(request) {
  const auth = await requireAdminPermission('USERS_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const { fullName, email, password, role } = await request.json();
  if (!fullName?.trim() || !email?.trim() || !password) {
    return NextResponse.json({ message: 'Full name, email, and password are required.' }, { status: 400 });
  }

  const normalizedRole = ['SUPER_ADMIN', 'ADVISOR', 'CONTENT_EDITOR'].includes(role) ? role : 'ADVISOR';
  const { data, error } = await supabase
    .from('admin_users')
    .insert({
      full_name: fullName.trim(),
      email: email.trim().toLowerCase(),
      password_hash: hashPassword(password),
      role: normalizedRole,
      is_active: true,
    })
    .select('id, full_name, email, role')
    .single();

  if (error) {
    return NextResponse.json({ message: error.message }, { status: error.code === '23505' ? 409 : 500 });
  }
  return NextResponse.json(data, { status: 201 });
}

export async function PATCH(request) {
  const auth = await requireAdminPermission('USERS_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const { id, active } = await request.json();
  const { error } = await supabase
    .from('admin_users')
    .update({ is_active: Boolean(active), updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json({ message: 'User status updated' });
}
