import nodemailer from 'nodemailer';

export async function sendEnquiryEmailNotification(enquiry) {
  const notifyTo = process.env.ENQUIRY_NOTIFY_TO?.trim();
  if (!notifyTo) {
    return { sent: false, reason: 'ENQUIRY_NOTIFY_TO not configured' };
  }

  const subject = `New FORZA Enquiry [${enquiry.reference_code}] — ${enquiry.service_required}`;
  const text = [
    'A new client enquiry has been submitted on FORZA Financial Services.',
    '',
    `Reference: ${enquiry.reference_code}`,
    `Type: ${enquiry.enquiry_type}`,
    `Name: ${enquiry.full_name}`,
    `Company: ${enquiry.company_name} (${enquiry.business_type})`,
    `Email: ${enquiry.business_email}`,
    `Phone: ${enquiry.phone_number}`,
    `Country: ${enquiry.country}`,
    `Service Required: ${enquiry.service_required}`,
    `Source Page: ${enquiry.source_page || '/'}`,
    '',
    'Message:',
    enquiry.message,
  ].join('\n');

  // Option 1: Resend HTTPS API (recommended for Vercel serverless)
  if (process.env.RESEND_API_KEY) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.MAIL_FROM || 'FORZA Financial Services <onboarding@resend.dev>',
        to: [notifyTo],
        subject,
        text,
      }),
    });
    if (!res.ok) {
      const errBody = await res.text();
      throw new Error(`Resend API error: ${errBody}`);
    }
    return { sent: true, provider: 'resend' };
  }

  // Option 2: Nodemailer SMTP
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to: notifyTo,
      subject,
      text,
    });
    return { sent: true, provider: 'smtp' };
  }

  return { sent: false, reason: 'No email provider credentials configured' };
}
