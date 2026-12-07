import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { validateEnquiryForm } from '@/lib/validation';
import { getSupabaseAdmin } from '@/lib/supabaseServer';
import { checkRateLimit } from '@/lib/rateLimit';
import { sendEnquiryEmailNotification } from '@/lib/mailer';

function extractIp(request) {
  const fwd = request.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return request.headers.get('x-real-ip') || '127.0.0.1';
}

export async function POST(request) {
  try {
    const body = await request.json();

    // 1. Honeypot check
    if (body.websiteTrap && String(body.websiteTrap).trim().length > 0) {
      return NextResponse.json({ message: 'Invalid submission.' }, { status: 400 });
    }

    // 2. Server-side validation
    const { isValid, errors } = validateEnquiryForm(body);
    if (!isValid) {
      return NextResponse.json(
        { message: 'Validation failed. Please review the highlighted fields.', errors },
        { status: 400 }
      );
    }

    // 3. Rate limiting
    const ip = extractIp(request);
    const maxPerHour = Number(process.env.ENQUIRY_RATE_LIMIT_PER_HOUR || 10);
    if (!checkRateLimit(ip, maxPerHour)) {
      return NextResponse.json(
        { message: 'Too many submissions from this network. Please try again later.' },
        { status: 429 }
      );
    }

    // 4. Require Supabase cloud storage
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return NextResponse.json(
        {
          message:
            'Cloud enquiry storage (Supabase) is not configured yet. Please set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in environment variables.',
        },
        { status: 503 }
      );
    }

    const emailNormalized = body.businessEmail.trim().toLowerCase();
    const serviceNormalized = body.serviceRequired.trim().toLowerCase();
    const fingerprint = crypto
      .createHash('sha256')
      .update(`${emailNormalized}|${serviceNormalized}`)
      .digest('hex');

    // 5. 24-hour duplicate check
    const cutoffIso = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
    const { data: existing } = await supabase
      .from('enquiries')
      .select('reference_code')
      .eq('submission_fingerprint', fingerprint)
      .gt('created_at', cutoffIso)
      .limit(1)
      .maybeSingle();

    if (existing) {
      return NextResponse.json(
        {
          message: `A similar enquiry was already received within the last 24 hours (Reference: ${existing.reference_code}).`,
        },
        { status: 409 }
      );
    }

    const enquiryType = ['CONSULTATION', 'QUOTE', 'CONTACT', 'SERVICE'].includes(
      String(body.enquiryType || '').toUpperCase()
    )
      ? String(body.enquiryType).toUpperCase()
      : 'CONSULTATION';

    const referenceCode = `FZA-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

    const { data: inserted, error: insertError } = await supabase
      .from('enquiries')
      .insert({
        reference_code: referenceCode,
        full_name: body.fullName.trim(),
        business_email: emailNormalized,
        phone_number: body.phoneNumber.trim(),
        company_name: body.companyName.trim(),
        country: body.country.trim(),
        service_required: body.serviceRequired.trim(),
        business_type: body.businessType.trim(),
        message: body.message.trim(),
        source_page: body.sourcePage || '/',
        enquiry_type: enquiryType,
        consent_given: true,
        status: 'NEW',
        submission_fingerprint: fingerprint,
        ip_address: ip,
      })
      .select()
      .single();

    if (insertError) {
      if (insertError.code === 'PGRST205') {
        return NextResponse.json(
          {
            message:
              'Database tables are not initialized yet. Please run supabase-schema.sql in your Supabase SQL Editor.',
          },
          { status: 503 }
        );
      }
      throw new Error(insertError.message);
    }

    await supabase.from('enquiry_activities').insert({
      enquiry_id: inserted.id,
      actor_name: 'System',
      activity_type: 'CREATED',
      notes: `Public enquiry submitted via ${body.sourcePage || '/'}`,
    });

    // 6. Email notification (non-blocking error handling so DB record is preserved)
    let emailStatus = { sent: false };
    try {
      emailStatus = await sendEnquiryEmailNotification(inserted);
    } catch (mailErr) {
      console.error('Enquiry email notification failed:', mailErr.message);
    }

    return NextResponse.json(
      {
        referenceCode: inserted.reference_code,
        status: inserted.status,
        emailNotified: emailStatus.sent,
        message: 'Enquiry submitted successfully.',
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Enquiry submission error:', err);
    return NextResponse.json(
      { message: 'Unable to process your enquiry right now.' },
      { status: 500 }
    );
  }
}
