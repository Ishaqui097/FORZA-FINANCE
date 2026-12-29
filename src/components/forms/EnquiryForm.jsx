'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, AlertCircle, Loader2, ArrowRight, Copy, Check } from 'lucide-react';
import { publicApi } from '@/lib/api';
import { validateEnquiryForm } from '@/lib/validation';
import { SERVICE_CATEGORIES } from '@/lib/catalog';

const BUSINESS_TYPES = [
  'Startup / Early-Stage',
  'Small & Medium Enterprise (SME)',
  'Private Limited / Corporation',
  'LLP / Partnership',
  'Sole Proprietorship / Individual',
  'Non-Profit / Trust',
  'International / Cross-Border Entity',
];

const COUNTRIES = [
  'India',
  'United States',
  'United Kingdom',
  'United Arab Emirates',
  'Singapore',
  'Other',
];

export default function EnquiryForm({
  enquiryType = 'CONSULTATION',
  defaultService = '',
  sourcePage = '/',
  heading = 'Schedule a Confidential Consultation',
  subheading = 'Share your requirements below. An advisory representative will respond with next steps.',
  submitLabel = 'Submit Enquiry',
  compact = false,
}) {
  const [form, setForm] = useState({
    fullName: '',
    businessEmail: '',
    phoneNumber: '',
    companyName: '',
    country: 'India',
    serviceRequired: defaultService,
    businessType: '',
    message: '',
    consentGiven: false,
    websiteTrap: '', // honeypot spam field
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [successData, setSuccessData] = useState(null);
  const [copiedRef, setCopiedRef] = useState(false);

  const handleCopyRef = async () => {
    if (!successData?.referenceCode) return;
    try {
      await navigator.clipboard.writeText(successData.referenceCode);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      setCopiedRef(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const { isValid, errors } = validateEnquiryForm(form);
    if (!isValid) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await publicApi.submitEnquiry({
        fullName: form.fullName.trim(),
        businessEmail: form.businessEmail.trim(),
        phoneNumber: form.phoneNumber.trim(),
        companyName: form.companyName.trim(),
        country: form.country.trim(),
        serviceRequired: form.serviceRequired.trim(),
        businessType: form.businessType.trim(),
        message: form.message.trim(),
        consentGiven: form.consentGiven,
        enquiryType,
        sourcePage,
        websiteTrap: form.websiteTrap,
      });
      setSuccessData(response);
      setFieldErrors({});
      setForm({
        fullName: '',
        businessEmail: '',
        phoneNumber: '',
        companyName: '',
        country: 'India',
        serviceRequired: defaultService,
        businessType: '',
        message: '',
        consentGiven: false,
        websiteTrap: '',
      });
    } catch (err) {
      if (err.details) {
        setFieldErrors(err.details);
      }
      setServerError(
        err.message || 'Unable to submit your enquiry right now. Please try again shortly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (successData) {
    return (
      <div className="rounded-sm border border-forest-800/20 bg-white p-8 shadow-sm">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="h-7 w-7 shrink-0 text-forest-800 mt-0.5" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
              Enquiry Received
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-forest-950">
              Thank you for contacting FORZA Financial Services
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
              Your enquiry has been logged in our system.
              {successData.referenceCode && (
                <>
                  {' '}
                  Reference ID:{' '}
                  <span className="inline-flex items-center gap-1.5 font-semibold text-forest-900">
                    <span>{successData.referenceCode}</span>
                    <button
                      type="button"
                      onClick={handleCopyRef}
                      title="Copy Reference ID"
                      aria-label="Copy Reference ID"
                      className="inline-flex items-center gap-1 rounded-sm border border-charcoal-200 bg-ivory-50 px-1.5 py-0.5 text-xs font-medium text-charcoal-700 hover:border-forest-800 hover:text-forest-900 transition"
                    >
                      {copiedRef ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-forest-800" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </span>
                  .
                </>
              )}{' '}
              One of our executive will get in touch with you shortly.
            </p>
            <button
              type="button"
              onClick={() => setSuccessData(null)}
              className="mt-5 text-sm font-medium text-forest-900 underline underline-offset-4 hover:text-gold-600"
            >
              Submit another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-sm border border-ivory-200 bg-white p-6 sm:p-8 shadow-sm"
    >
      {heading && (
        <div className="mb-6">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            {heading}
          </h3>
          {subheading && (
            <p className="mt-1.5 text-sm text-charcoal-600">{subheading}</p>
          )}
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-3 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Honeypot field hidden from users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="websiteTrap">Website</label>
        <input
          id="websiteTrap"
          name="websiteTrap"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.websiteTrap}
          onChange={handleChange}
        />
      </div>

      <div className={`grid grid-cols-1 ${compact ? 'gap-4' : 'sm:grid-cols-2 gap-5'}`}>
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full rounded-sm border border-charcoal-200 bg-ivory-50/40 px-3.5 py-2.5 text-sm text-charcoal-900 focus:border-forest-800 focus:outline-none focus:ring-1 focus:ring-forest-800"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="businessEmail" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
            Business Email *
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            value={form.businessEmail}
            onChange={handleChange}
            placeholder="name@company.com"
            className="w-full rounded-sm border border-charcoal-200 bg-ivory-50/40 px-3.5 py-2.5 text-sm text-charcoal-900 focus:border-forest-800 focus:outline-none focus:ring-1 focus:ring-forest-800"
          />
          {fieldErrors.businessEmail && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.businessEmail}</p>
          )}
        </div>

        <div>
          <label htmlFor="phoneNumber" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
            Phone Number *
          </label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            value={form.phoneNumber}
            onChange={handleChange}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-sm border border-charcoal-200 bg-ivory-50/40 px-3.5 py-2.5 text-sm text-charcoal-900 focus:border-forest-800 focus:outline-none focus:ring-1 focus:ring-forest-800"
          />
          {fieldErrors.phoneNumber && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.phoneNumber}</p>
          )}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
            Company Name *
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            value={form.companyName}
            onChange={handleChange}
            placeholder="Registered or trading name"
            className="w-full rounded-sm border border-charcoal-200 bg-ivory-50/40 px-3.5 py-2.5 text-sm text-charcoal-900 focus:border-forest-800 focus:outline-none focus:ring-1 focus:ring-forest-800"
          />
          {fieldErrors.companyName && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.companyName}</p>
          )}
        </div>

        <div>
          <label htmlFor="country" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
            Country / Jurisdiction *
          </label>
          <select
            id="country"
            name="country"
            value={form.country}
            onChange={handleChange}
            className="w-full rounded-sm border border-charcoal-200 bg-ivory-50/40 px-3.5 py-2.5 text-sm text-charcoal-900 focus:border-forest-800 focus:outline-none focus:ring-1 focus:ring-forest-800"
          >
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {fieldErrors.country && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.country}</p>
          )}
        </div>

        <div>
          <label htmlFor="businessType" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
            Business Type *
          </label>
          <select
            id="businessType"
            name="businessType"
            value={form.businessType}
            onChange={handleChange}
            className="w-full rounded-sm border border-charcoal-200 bg-ivory-50/40 px-3.5 py-2.5 text-sm text-charcoal-900 focus:border-forest-800 focus:outline-none focus:ring-1 focus:ring-forest-800"
          >
            <option value="">Select entity type</option>
            {BUSINESS_TYPES.map((bt) => (
              <option key={bt} value={bt}>
                {bt}
              </option>
            ))}
          </select>
          {fieldErrors.businessType && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.businessType}</p>
          )}
        </div>

        <div className={compact ? '' : 'sm:col-span-2'}>
          <label htmlFor="serviceRequired" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
            Service Required *
          </label>
          <select
            id="serviceRequired"
            name="serviceRequired"
            value={form.serviceRequired}
            onChange={handleChange}
            className="w-full rounded-sm border border-charcoal-200 bg-ivory-50/40 px-3.5 py-2.5 text-sm text-charcoal-900 focus:border-forest-800 focus:outline-none focus:ring-1 focus:ring-forest-800"
          >
            <option value="">Select a service division or advisory area</option>
            {SERVICE_CATEGORIES.map((cat) => (
              <optgroup key={cat.slug} label={cat.name}>
                <option value={cat.name}>{cat.name} (General)</option>
                {cat.services.map((srv) => (
                  <option key={srv.slug} value={srv.name}>
                    {srv.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {fieldErrors.serviceRequired && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.serviceRequired}</p>
          )}
        </div>

        <div className={compact ? '' : 'sm:col-span-2'}>
          <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
            How Can We Assist? *
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={form.message}
            onChange={handleChange}
            placeholder="Briefly describe your financial, taxation, accounting, or compliance requirements..."
            className="w-full rounded-sm border border-charcoal-200 bg-ivory-50/40 px-3.5 py-2.5 text-sm text-charcoal-900 focus:border-forest-800 focus:outline-none focus:ring-1 focus:ring-forest-800"
          />
          {fieldErrors.message && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.message}</p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            name="consentGiven"
            checked={form.consentGiven}
            onChange={handleChange}
            className="mt-1 h-4 w-4 rounded-sm border-charcoal-300 text-forest-900 focus:ring-forest-800"
          />
          <span className="text-xs leading-relaxed text-charcoal-600">
            I have read the{' '}
            <Link
              href="/finance/privacy-policy"
              className="font-semibold text-forest-900 underline underline-offset-4 hover:text-gold-600"
            >
              Privacy Policy
            </Link>{' '}
            and understand how FORZA Financial Services processes my personal information to
            respond to my enquiry. *
          </span>
        </label>
        {fieldErrors.consentGiven && (
          <p className="mt-1 text-xs text-red-700">{fieldErrors.consentGiven}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-forest-900 px-7 py-3 text-sm font-semibold text-ivory-50 transition hover:bg-forest-800 disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            {submitLabel}
            <ArrowRight className="h-4 w-4 text-gold-400" />
          </>
        )}
      </button>
    </form>
  );
}
