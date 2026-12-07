import { NextResponse } from 'next/server';
import { requireAdminPermission } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabaseServer';

export async function GET(request) {
  const auth = await requireAdminPermission('ENQUIRIES_READ');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status')?.trim().toUpperCase();
  const search = searchParams.get('search')?.trim();

  let query = supabase
    .from('enquiries')
    .select('*, assignee:admin_users(id, full_name)')
    .order('created_at', { ascending: false })
    .limit(100);

  if (status) {
    query = query.eq('status', status);
  }
  if (search) {
    query = query.or(
      `full_name.ilike.%${search}%,business_email.ilike.%${search}%,company_name.ilike.%${search}%,reference_code.ilike.%${search}%`
    );
  }

  const { data, error } = await query;
  if (error) return NextResponse.json({ message: error.message }, { status: 500 });

  const items = (data || []).map((e) => ({
    id: e.id,
    referenceCode: e.reference_code,
    fullName: e.full_name,
    businessEmail: e.business_email,
    phoneNumber: e.phone_number,
    companyName: e.company_name,
    country: e.country,
    serviceRequired: e.service_required,
    businessType: e.business_type,
    enquiryType: e.enquiry_type,
    status: e.status,
    assignedToId: e.assigned_to,
    assignedToName: e.assignee?.full_name || null,
    createdAt: e.created_at,
  }));

  return NextResponse.json({ items });
}
