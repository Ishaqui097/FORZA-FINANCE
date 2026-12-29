import Link from 'next/link';
import SiteShell from '@/components/layout/SiteShell';
import LegalDocumentLayout from '@/components/legal/LegalDocumentLayout';
import { DEFAULT_SITE_SETTINGS } from '@/lib/catalog';
import { getPublicSettings } from '@/lib/publicData';

function getConfiguredSiteUrl() {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || '').trim();
  if (!raw || raw.includes('localhost')) return null;
  try {
    return new URL(raw).origin;
  } catch {
    return null;
  }
}

export async function generateMetadata() {
  const origin = getConfiguredSiteUrl();
  return {
    title: {
      absolute: 'Privacy Policy | FORZA Financial Services',
    },
    description:
      'Learn how FORZA Financial Services collects, uses, stores, and protects personal, business, and financial information.',
    ...(origin
      ? {
          alternates: {
            canonical: `${origin}/finance/privacy-policy`,
          },
          openGraph: {
            title: 'Privacy Policy | FORZA Financial Services',
            description:
              'Learn how FORZA Financial Services collects, uses, stores, and protects personal, business, and financial information.',
            url: `${origin}/finance/privacy-policy`,
          },
        }
      : {}),
  };
}

const SECTIONS = [
  { id: 'introduction', label: '1. Introduction' },
  { id: 'information-we-collect', label: '2. Information We Collect' },
  { id: 'personal-information', label: '3. Personal Information' },
  { id: 'business-financial-information', label: '4. Business and Financial Information' },
  { id: 'how-we-collect', label: '5. How We Collect Information' },
  { id: 'purpose-of-collecting', label: '6. Purpose of Collecting Information' },
  { id: 'confidential-business-info', label: '7. Financial and Confidential Business Information' },
  { id: 'sharing-disclosure', label: '8. Sharing and Disclosure' },
  { id: 'data-storage-security', label: '9. Data Storage and Security' },
  { id: 'cookies-analytics', label: '10. Cookies and Website Analytics' },
  { id: 'third-party-services', label: '11. Third-Party Services' },
  { id: 'data-retention', label: '12. Data Retention' },
  { id: 'user-privacy-rights', label: '13. User Privacy Rights' },
  { id: 'international-transfers', label: '14. International Data Transfers' },
  { id: 'childrens-privacy', label: "15. Children's Privacy" },
  { id: 'external-links', label: '16. External Links' },
  { id: 'changes-to-policy', label: '17. Changes to This Privacy Policy' },
  { id: 'contact-privacy', label: '18. Contact and Privacy-Related Enquiries' },
];

export default async function PrivacyPolicyPage() {
  const remoteSettings = await getPublicSettings();
  const settings = { ...DEFAULT_SITE_SETTINGS, ...remoteSettings };
  const displayAddress =
    settings.office_address && !settings.office_address.includes('Configurable via Admin Settings')
      ? settings.office_address
      : '[Registered Office Address — To Be Confirmed]';

  return (
    <SiteShell>
      <LegalDocumentLayout
        title="Privacy Policy"
        breadcrumbLabel="Privacy Policy"
        intro="This Privacy Policy explains how FORZA Financial Services collects, uses, stores, protects, and discloses personal, business, and financial information submitted through our website and service enquiries."
        effectiveDate="December 2026 (Pending Final Entity Verification)"
        lastUpdated="December 29, 2026"
        sections={SECTIONS}
      >
        <section id="introduction" className="scroll-mt-28 space-y-3">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            1. Introduction
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            FORZA Financial Services (&ldquo;FORZA Financial Services&rdquo;, &ldquo;we&rdquo;,
            &ldquo;us&rdquo;, or &ldquo;our&rdquo;), operating as part of the FORZA Business Group (
            <span className="italic">
              [Registered Legal Entity Name — To Be Confirmed prior to commercial publication]
            </span>
            ), is committed to safeguarding the privacy and confidentiality of information
            entrusted to us by website visitors, prospective clients, and business partners.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Our practice provides Accounting &amp; Bookkeeping, Taxation &amp; Tax Advisory
            Services, GST &amp; Regulatory Compliance, Business Incorporation, Entity Structuring,
            Financial Reporting, Outsourced Finance Operations, and Business Financial Support. By
            accessing our website or submitting an enquiry, you acknowledge the practices described
            in this Privacy Policy.
          </p>
        </section>

        <section
          id="information-we-collect"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            2. Information We Collect
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Depending on how you interact with our website or engage our team, we may collect both
            personal contact details and commercial or financial information necessary to evaluate
            and respond to your service enquiry. We do not collect payment card or online banking
            credentials through this website, as online payment processing is not enabled.
          </p>
        </section>

        <section
          id="personal-information"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            3. Personal Information
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            When you submit an enquiry through our consultation, quote, or contact forms, we may
            collect personal information including:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-charcoal-700">
            <li>Full name and role or designation within your organisation.</li>
            <li>Business or personal email address and telephone or WhatsApp number.</li>
            <li>Country, state, or operating jurisdiction.</li>
            <li>Any personal details you voluntarily include in your enquiry message.</li>
          </ul>
        </section>

        <section
          id="business-financial-information"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            4. Business and Financial Information
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            In the course of initial consultations or subsequent client engagements, businesses may
            share commercial and financial records with us, including:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-charcoal-700">
            <li>
              Company or entity name, business structure, and incorporation or registration
              details.
            </li>
            <li>
              Accounting ledgers, trial balances, bank statements, invoices, and financial
              reporting data.
            </li>
            <li>
              Taxation records, GST returns, reconciliation schedules, and statutory filing
              histories.
            </li>
            <li>
              Entity structuring plans, governance records, and outsourced finance operational
              requirements.
            </li>
          </ul>
        </section>

        <section
          id="how-we-collect"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            5. How We Collect Information
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-charcoal-700">
            <li>
              <strong>Website Enquiry Forms:</strong> Information submitted directly via our
              consultation and contact forms when you request information about our services.
            </li>
            <li>
              <strong>Direct Communications:</strong> Information shared via email, telephone,
              WhatsApp enquiries initiated by you, or scheduled consultation calls.
            </li>
            <li>
              <strong>Engagement Onboarding:</strong> Documents and financial records provided
              during formal client onboarding under an executed engagement agreement.
            </li>
          </ul>
        </section>

        <section
          id="purpose-of-collecting"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            6. Purpose of Collecting Information
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-charcoal-700">
            <li>Responding to your consultation, service scope, or general enquiries.</li>
            <li>
              Assessing your requirements for Accounting &amp; Bookkeeping, Taxation &amp; Tax
              Advisory Services, GST &amp; Regulatory Compliance, Business Incorporation, Entity
              Structuring, Financial Reporting, Outsourced Finance Operations, or Business
              Financial Support.
            </li>
            <li>Delivering contracted financial, accounting, and compliance support services.</li>
            <li>Preventing duplicate submissions, automated spam, and misuse of our enquiry forms.</li>
            <li>Complying with applicable legal, regulatory, and record-keeping obligations.</li>
          </ul>
        </section>

        <section
          id="confidential-business-info"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            7. Financial and Confidential Business Information
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            We treat all client accounting records, tax filings, bank reconciliations, corporate
            formation documents, financial reports, and commercial disclosures as strictly
            confidential. Such information is accessed only by authorised personnel involved in
            evaluating your enquiry or delivering agreed services, and is never sold or used for
            third-party advertising.
          </p>
        </section>

        <section
          id="sharing-disclosure"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            8. Sharing and Disclosure
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            We do not sell, rent, or trade your personal or business information. Information may be
            disclosed only in the following limited circumstances:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-charcoal-700">
            <li>
              <strong>Authorised Specialists:</strong> Where statutory audits, attestations, or
              regulated filings require coordination with duly licensed independent professionals,
              subject to client authorisation and confidentiality obligations.
            </li>
            <li>
              <strong>Infrastructure &amp; Communication Providers:</strong> Cloud hosting,
              database, and email delivery services strictly necessary to store enquiries and
              respond to your requests.
            </li>
            <li>
              <strong>Legal Obligations:</strong> Where disclosure is required by applicable Indian
              law, court order, or statutory authority.
            </li>
          </ul>
        </section>

        <section
          id="data-storage-security"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            9. Data Storage and Security
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Enquiry submissions are stored using access-controlled cloud infrastructure, and
            administrative access is restricted to authorised personnel. Data transmitted between
            your browser and our website is protected using standard HTTPS/TLS encryption where
            supported by your connection.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            While we apply reasonable technical and organisational safeguards appropriate to the
            sensitivity of the information we handle, no internet transmission or electronic storage
            system can be guaranteed 100% secure, and FORZA Financial Services does not claim any
            independent security certification not expressly confirmed.
          </p>
        </section>

        <section
          id="cookies-analytics"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            10. Cookies and Website Analytics
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Our public website does not deploy third-party advertising or behavioural tracking
            cookies, and third-party website analytics tools are not currently enabled or claimed
            as active. Strictly necessary session cookies may be used solely for authenticated
            access to internal administrative routes. If analytics or preference cookies are
            introduced in the future, this Privacy Policy will be updated accordingly.
          </p>
        </section>

        <section
          id="third-party-services"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            11. Third-Party Services
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Our website relies on managed hosting, database infrastructure, and email transport
            services to process enquiry submissions and communications. If you choose to click our
            WhatsApp Enquiry link, your interaction with WhatsApp is governed by WhatsApp&rsquo;s
            own privacy policy and terms of service.
          </p>
        </section>

        <section
          id="data-retention"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            12. Data Retention
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            We retain enquiry and client information only for as long as necessary to respond to
            your request, evaluate or deliver contracted services, maintain internal records, or
            satisfy applicable statutory retention requirements under Indian law. You may request
            deletion of your enquiry data where no ongoing legal or contractual retention
            obligation applies.
          </p>
        </section>

        <section
          id="user-privacy-rights"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            13. User Privacy Rights
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            This Privacy Policy is structured with reference to applicable Indian data protection
            laws, including the Information Technology Act, 2000, the Information Technology
            (Reasonable Security Practices and Procedures and Sensitive Personal Data or
            Information) Rules, 2011, and the Digital Personal Data Protection Act, 2023 (alongside
            rules notified thereunder), subject to their applicable commencement and scope.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Subject to applicable law and verification of your identity, you may request access to,
            correction or updating of, or erasure of personal information you have submitted to us,
            or withdraw consent for future processing by contacting us using the details in Section
            18.
          </p>
        </section>

        <section
          id="international-transfers"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            14. International Data Transfers
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            While FORZA Financial Services&rsquo; primary market focus is India, our cloud hosting,
            database, and email infrastructure providers may process or store data on servers
            located outside India. Where data is transferred or processed across borders, we rely on
            reputable infrastructure providers and applicable legal safeguards.
          </p>
        </section>

        <section
          id="childrens-privacy"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            15. Children&rsquo;s Privacy
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Our website and financial services are intended strictly for businesses, founders, and
            adult professionals. We do not knowingly collect personal information from individuals
            under 18 years of age.
          </p>
        </section>

        <section
          id="external-links"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            16. External Links
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Our website may contain links to external platforms (such as WhatsApp) or third-party
            resources. We are not responsible for the privacy practices, security, or content of
            external websites.
          </p>
        </section>

        <section
          id="changes-to-policy"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            17. Changes to This Privacy Policy
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            We may update this Privacy Policy periodically to reflect operational changes, legal
            developments, or updates to our website configuration. The &ldquo;Last Updated&rdquo;
            date at the top of this page indicates the most recent revision.
          </p>
        </section>

        <section
          id="contact-privacy"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            18. Contact and Privacy-Related Enquiries
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            For questions regarding this Privacy Policy, data access or correction requests, or
            privacy-related grievances, please contact:
          </p>
          <div className="rounded-sm border border-ivory-200 bg-ivory-50 p-5 text-sm text-charcoal-700 space-y-1.5">
            <p className="font-semibold text-forest-950">FORZA Financial Services</p>
            <p>
              <strong>Legal Entity:</strong> [Registered Legal Entity Name — To Be Confirmed]
            </p>
            <p>
              <strong>Grievance / Privacy Contact:</strong> [Designated Officer Name — To Be
              Confirmed]
            </p>
            <p>
              <strong>Email:</strong> {settings.contact_email}
            </p>
            <p>
              <strong>Telephone:</strong> {settings.contact_phone}
            </p>
            <p>
              <strong>Address:</strong> {displayAddress}
            </p>
          </div>
          <p className="pt-2 text-sm text-charcoal-600">
            You can also reach us through our{' '}
            <Link
              href="/contact"
              className="font-semibold text-forest-900 underline underline-offset-4 hover:text-gold-600"
            >
              Contact Page
            </Link>
            .
          </p>
        </section>
      </LegalDocumentLayout>
    </SiteShell>
  );
}
