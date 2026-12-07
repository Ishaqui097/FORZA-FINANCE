import { NextResponse } from 'next/server';
import { requireAdminPermission } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabaseServer';

const VALID_STATUSES = ['NEW', 'IN_REVIEW', 'CONTACTED', 'QUALIFIED', 'CLOSED', 'SPAM'];

export async function GET(request, { params }) {
  const auth = await requireAdminPermission('ENQUIRIES_READ');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const { id } = await params;
  const { data: e, error } = await supabase
    .from('enquiries')
    .select('*, assignee:admin_users(id, full_name)')
    .eq('id', id)
    .maybeSingle();

  if (error || !e) return NextResponse.json({ message: 'Enquiry not found' }, { status: 404 });

  const { data: activities } = await supabase
    .from('enquiry_activities')
    .select('*')
    .eq('enquiry_id', id)
    .order('created_at', { ascending: false });

  return NextResponse.json({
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
    message: e.message,
    sourcePage: e.source_page,
    status: e.status,
    assignedToId: e.assigned_to,
    assignedToName: e.assignee?.full_name || null,
    createdAt: e.created_at,
    activities: (activities || []).map((a) => ({
      id: a.id,
      activityType: a.activity_type,
      notes: a.notes,
      actorName: a.actor_name,
      createdAt: a.created_at,
    })),
  });
}

export async function PATCH(request, { params }) {
  const auth = await requireAdminPermission('ENQUIRIES_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const { id } = await params;
  const body = await request.json();

  const { data: existing } = await supabase.from('enquiries').select('*').eq('id', id).maybeSingle();
  if (!existing) return NextResponse.json({ message: 'Enquiry not found' }, { status: 404 });

  const updates = { updated_at: new Date().toISOString() };
  let logType = null;
  let logNote = null;

  if (body.status !== undefined) {
    const newStatus = String(body.status).toUpperCase();
    if (!VALID_STATUSES.includes(newStatus)) {
      return NextResponse.json({ message: 'Invalid status' }, { status: 400 });
    }
    updates.status = newStatus;
    logType = 'STATUS_CHANGE';
    logNote = `Status updated from ${existing.status} to ${newStatus}`;
  }

  if (body.assignedToId !== undefined) {
    updates.assigned_to = body.assignedToId ? Number(body.assignedToId) : null;
    logType = 'ASSIGNED';
    logNote = updates.assigned_to ? `Assigned to user #${updates.assigned_to}` : 'Unassigned';
  }

  const { error } = await supabase.from('enquiries').update(updates).eq('id', id);
  if (error) return NextResponse.json({ message: error.message }, { status: 500 });

  if (logType) {
    await supabase.from('enquiry_activities').insert({
      enquiry_id: Number(id),
      actor_name: auth.session.fullName,
      activity_type: logType,
      notes: logNote,
    });
  }

  return NextResponse.json({ message: 'Updated' });
}

export async function POST(request, { params }) {
  const auth = await requireAdminPermission('ENQUIRIES_MANAGE');
  if (auth.error) return NextResponse.json({ message: auth.error }, { status: auth.status });

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ message: 'Supabase not configured' }, { status: 503 });

  const { id } = await params;
  const { notes } = await request.json();
  if (!notes || !String(notes).trim()) {
    return NextResponse.json({ message: 'Note cannot be empty' }, { status: 400 });
  }

  await supabase.from('enquiry_activities').insert({
    enquiry_id: Number(id),
    actor_name: auth.session.fullName,
    activity_type: 'NOTE',
    notes: String(notes).trim(),
  });

  return NextResponse.json({ message: 'Note added' });
}
