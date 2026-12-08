import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import SiteShell from '@/components/layout/SiteShell';
import EnquiryForm from '@/components/forms/EnquiryForm';
import { DEFAULT_SITE_SETTINGS } from '@/lib/catalog';
import { getPublicSettings } from '@/lib/publicData';

export const metadata = {
  title: 'Contact Us',
  description:
    'Book a consultation, request a proposal, or contact FORZA Financial Services regarding taxation, accounting, incorporation, and compliance.',
};

export default async function ContactPage({ searchParams }) {
  const resolvedParams = await searchParams;
  const typeParam = resolvedParams?.type?.toUpperCase();
  const enquiryType = ['CONSULTATION', 'QUOTE', 'CONTACT', 'SERVICE'].includes(typeParam)
    ? typeParam
    : 'CONSULTATION';

  const remoteSettings = await getPublicSettings();
  const settings = { ...DEFAULT_SITE_SETTINGS, ...remoteSettings };
  const whatsappClean = String(settings.whatsapp_number || '').replace(/[^\d]/g, '');

  const headingByType = {
    CONSULTATION: 'Book a Consultation',
    QUOTE: 'Request a Proposal / Quote',
    CONTACT: 'Contact Our Experts',
    SERVICE: 'Service Enquiry',
  };

  return (
    <SiteShell>
      <section className="bg-forest-950 text-ivory-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400 mb-4">
            Client Acquisition &amp; Advisory Desk
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold max-w-3xl">
            Speak With FORZA Financial Services
          </h1>
          <p className="mt-5 text-base sm:text-lg text-ivory-200/85 max-w-2xl leading-relaxed">
            Whether you are incorporating a new venture, structuring tax compliance, or seeking
            dependable monthly accounting, our team is ready to assist.
          </p>
        </div>
      </section>

      <section className="py-20 bg-ivory-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-sm border border-ivory-200 bg-white p-7 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  Direct Channels
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-forest-950">
                  Office &amp; Desk Details
                </h2>
              </div>

              <div className="space-y-4 text-sm text-charcoal-700">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-forest-950">Business Email</p>
                    <div className="space-y-1 text-charcoal-600">
                      {String(settings.contact_email || '')
                        .split(/[\/,]/)
                        .map((em) => em.trim())
                        .filter(Boolean)
                        .map((em) => (
                          <a
                            key={em}
                            href={`mailto:${em}`}
                            className="block hover:text-forest-900 break-all"
                          >
                            {em}
                          </a>
                        ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-forest-950">Telephone</p>
                    <div className="space-y-1 text-charcoal-600">
                      {String(settings.contact_phone || '')
                        .split(/[\/,]/)
                        .map((num) => num.trim())
                        .filter(Boolean)
                        .map((num) => (
                          <a
                            key={num}
                            href={`tel:${num.replace(/\s+/g, '')}`}
                            className="block hover:text-forest-900"
                          >
                            {num}
                          </a>
                        ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-forest-950">Office Location</p>
                    <p className="text-charcoal-600">{settings.office_address}</p>
                  </div>
                </div>
              </div>

              {whatsappClean && (
                <a
                  href={`https://wa.me/${whatsappClean}?text=${encodeURIComponent(
                    'Hello FORZA Financial Services, I would like to schedule a consultation.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-forest-900 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-ivory-50 hover:bg-forest-800 transition"
                >
                  <MessageSquare className="h-4 w-4 text-gold-400" />
                  WhatsApp Enquiry
                </a>
              )}
            </div>
          </div>

          {/* Enquiry Form Column */}
          <div className="lg:col-span-8">
            <EnquiryForm
              enquiryType={enquiryType}
              sourcePage="/contact"
              heading={headingByType[enquiryType]}
              subheading="All enquiries are securely logged and reviewed by our advisory desk."
            />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
