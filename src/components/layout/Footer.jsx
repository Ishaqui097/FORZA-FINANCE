import Link from 'next/link';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { SERVICE_CATEGORIES, DEFAULT_SITE_SETTINGS } from '@/lib/catalog';

export default function Footer({ settings = {} }) {
  const s = { ...DEFAULT_SITE_SETTINGS, ...settings };
  const whatsappClean = String(s.whatsapp_number || '').replace(/[^\d]/g, '');

  return (
    <footer className="bg-forest-950 text-ivory-100 border-t border-forest-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-forest-800 text-gold-400 font-serif text-xl font-bold">
                F
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-ivory-50">FORZA</p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                  Financial Services
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ivory-200/80">
              {s.brand_tagline} Independent financial consulting, accounting, taxation, and
              regulatory compliance advisory.
            </p>
            <p className="mt-4 text-xs text-gold-400/90">
              Primary Jurisdiction: {s.primary_jurisdiction}
            </p>
          </div>

          {/* Service Divisions */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-ivory-50 mb-4">
              Service Divisions
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory-200/80">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/services/${cat.slug}`}
                    className="hover:text-gold-400 transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Firm Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-ivory-50 mb-4">Firm</h3>
            <ul className="space-y-2.5 text-sm text-ivory-200/80">
              <li>
                <Link href="/about" className="hover:text-gold-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-gold-400 transition-colors">
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link href="/approach" className="hover:text-gold-400 transition-colors">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-gold-400 transition-colors">
                  Insights &amp; Resources
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-400 transition-colors">
                  Book a Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-ivory-50 mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-ivory-200/80">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-gold-400 shrink-0 mt-1" />
                <div className="space-y-1">
                  {String(s.contact_email || '')
                    .split(/[\/,]/)
                    .map((em) => em.trim())
                    .filter(Boolean)
                    .map((em) => (
                      <a
                        key={em}
                        href={`mailto:${em}`}
                        className="block hover:text-gold-400 break-all"
                      >
                        {em}
                      </a>
                    ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-gold-400 shrink-0 mt-1" />
                <div className="space-y-1">
                  {String(s.contact_phone || '')
                    .split(/[\/,]/)
                    .map((num) => num.trim())
                    .filter(Boolean)
                    .map((num) => (
                      <a
                        key={num}
                        href={`tel:${num.replace(/\s+/g, '')}`}
                        className="block hover:text-gold-400"
                      >
                        {num}
                      </a>
                    ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold-400 shrink-0 mt-1" />
                <span>{s.office_address}</span>
              </li>
              {whatsappClean && (
                <li className="pt-1">
                  <a
                    href={`https://wa.me/${whatsappClean}?text=${encodeURIComponent(
                      'Hello FORZA Financial Services, I would like to enquire about your services.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-gold-500/40 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-gold-400 hover:bg-forest-900"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    WhatsApp Enquiry
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Regulatory Disclaimer */}
        <div className="mt-12 border-t border-forest-800 pt-8 text-xs leading-relaxed text-ivory-200/65 space-y-3">
          <p>{s.regulatory_disclaimer}</p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <p>
              &copy; {new Date().getFullYear()} {s.brand_name}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-5 text-ivory-200/75">
              <Link
                href="/finance/privacy-policy"
                className="hover:text-gold-400 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/finance/terms-and-conditions"
                className="hover:text-gold-400 transition-colors"
              >
                Terms &amp; Conditions
              </Link>
              <span className="text-ivory-200/50">Part of FORZA Business Group</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
