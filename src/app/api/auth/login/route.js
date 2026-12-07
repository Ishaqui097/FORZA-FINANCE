import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabaseServer';
import {
  SESSION_COOKIE_NAME,
  signSessionToken,
  verifyPassword,
  getPermissionsForRole,
} from '@/lib/auth';

export async function POST(request) {
  try {
    const { email, password } = await request.json();
    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required.' }, { status: 400 });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    let userRecord = null;

    const supabase = getSupabaseAdmin();
    if (supabase) {
      const { data } = await supabase
        .from('admin_users')
        .select('id, full_name, email, password_hash, role, is_active')
        .eq('email', normalizedEmail)
        .maybeSingle();

      if (data) {
        if (!data.is_active) {
          return NextResponse.json({ message: 'Account is disabled.' }, { status: 403 });
        }
        if (!verifyPassword(password, data.password_hash)) {
          return NextResponse.json({ message: 'Invalid email or password.' }, { status: 401 });
        }
        await supabase
          .from('admin_users')
          .update({ last_login_at: new Date().toISOString() })
          .eq('id', data.id);

        userRecord = {
          id: data.id,
          fullName: data.full_name,
          email: data.email,
          role: data.role,
        };
      }
    }

    // Bootstrap / env-configured Super Admin fallback
    if (
      !userRecord &&
      process.env.ADMIN_EMAIL &&
      process.env.ADMIN_PASSWORD &&
      normalizedEmail === process.env.ADMIN_EMAIL.trim().toLowerCase() &&
      password === process.env.ADMIN_PASSWORD
    ) {
      userRecord = {
        id: 0,
        fullName: 'FORZA Administrator',
        email: normalizedEmail,
        role: 'SUPER_ADMIN',
      };
    }

    if (!userRecord) {
      return NextResponse.json({ message: 'Invalid email or password.' }, { status: 401 });
    }

    const token = signSessionToken(userRecord);
    const response = NextResponse.json({
      user: {
        ...userRecord,
        permissions: getPermissionsForRole(userRecord.role),
      },
    });

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch (err) {
    console.error('Login error:', err);
    return NextResponse.json({ message: 'Authentication failed.' }, { status: 500 });
  }
}
