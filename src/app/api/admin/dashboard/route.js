import { NextResponse } from 'next/server';
import { requireAdminPermission } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabaseServer';

export async function GET() {
  const auth = await requireAdminPermission(null);
  if (auth.error) {
    return NextResponse.json({ message: auth.error }, { status: auth.status });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { message: 'Supabase is not configured. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.' },
      { status: 503 }
    );
  }

  const [totalEnq, newEnq, qualifiedEnq, totalServices, totalInsights] = await Promise.all([
    supabase.from('enquiries').select('id', { count: 'exact', head: true }),
    supabase.from('enquiries').select('id', { count: 'exact', head: true }).eq('status', 'NEW'),
    supabase.from('enquiries').select('id', { count: 'exact', head: true }).eq('status', 'QUALIFIED'),
    supabase.from('services').select('id', { count: 'exact', head: true }),
    supabase.from('blog_posts').select('id', { count: 'exact', head: true }),
  ]);

  return NextResponse.json({
    totalEnquiries: totalEnq.count ?? 0,
    newEnquiries: newEnq.count ?? 0,
    qualifiedEnquiries: qualifiedEnq.count ?? 0,
    totalServices: totalServices.count ?? 0,
    totalInsights: totalInsights.count ?? 0,
  });
}
