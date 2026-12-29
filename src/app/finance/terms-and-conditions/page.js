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
      absolute: 'Terms & Conditions | FORZA Financial Services',
    },
    description:
      'Review the Terms & Conditions governing the use of the FORZA Financial Services website and professional service engagements.',
    ...(origin
      ? {
          alternates: {
            canonical: `${origin}/finance/terms-and-conditions`,
          },
          openGraph: {
            title: 'Terms & Conditions | FORZA Financial Services',
            description:
              'Review the Terms & Conditions governing the use of the FORZA Financial Services website and professional service engagements.',
            url: `${origin}/finance/terms-and-conditions`,
          },
        }
      : {}),
  };
}

const SECTIONS = [
  { id: 'acceptance', label: '1. Introduction and Acceptance of Terms' },
  { id: 'about-forza', label: '2. About FORZA Financial Services' },
  { id: 'scope-of-services', label: '3. Scope of Services' },
  { id: 'client-responsibilities', label: '4. Client Responsibilities' },
  { id: 'information-document-submission', label: '5. Information and Document Submission' },
  { id: 'fees-charges-payment', label: '6. Fees, Charges and Payment Terms' },
  { id: 'service-engagement-deliverables', label: '7. Service Engagement and Deliverables' },
  { id: 'taxation-regulatory-compliance', label: '8. Taxation and Regulatory Compliance' },
  { id: 'qualified-professional-services', label: '9. Qualified Professional Services' },
  { id: 'confidentiality', label: '10. Confidentiality' },
  { id: 'intellectual-property', label: '11. Intellectual Property Rights' },
  { id: 'website-usage', label: '12. Website Usage and Restrictions' },
  { id: 'third-party-services-links', label: '13. Third-Party Services and External Links' },
  { id: 'disclaimer', label: '14. Disclaimer' },
  { id: 'limitation-of-liability', label: '15. Limitation of Liability' },
  { id: 'indemnification', label: '16. Indemnification' },
  { id: 'suspension-termination', label: '17. Suspension and Termination' },
  { id: 'force-majeure', label: '18. Force Majeure' },
  { id: 'governing-law', label: '19. Governing Law and Jurisdiction' },
  { id: 'amendments-to-terms', label: '20. Amendments to These Terms' },
  { id: 'contact-information', label: '21. Contact Information' },
];

export default async function TermsAndConditionsPage() {
  const remoteSettings = await getPublicSettings();
  const settings = { ...DEFAULT_SITE_SETTINGS, ...remoteSettings };
  const displayAddress =
    settings.office_address && !settings.office_address.includes('Configurable via Admin Settings')
      ? settings.office_address
      : '[Registered Office Address — To Be Confirmed]';

  return (
    <SiteShell>
      <LegalDocumentLayout
        title="Terms & Conditions"
        breadcrumbLabel="Terms & Conditions"
        intro="These Terms & Conditions govern your access to and use of the FORZA Financial Services website, as well as the general terms applicable to service enquiries and client engagements."
        effectiveDate="December 2026 (Pending Final Entity Verification)"
        lastUpdated="December 29, 2026"
        sections={SECTIONS}
      >
        <section id="acceptance" className="scroll-mt-28 space-y-3">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            1. Introduction and Acceptance of Terms
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            By accessing or using this website, submitting an enquiry, or requesting a consultation
            with FORZA Financial Services, you agree to be bound by these Terms &amp; Conditions and
            our{' '}
            <Link
              href="/finance/privacy-policy"
              className="font-semibold text-forest-900 underline underline-offset-4 hover:text-gold-600"
            >
              Privacy Policy
            </Link>
            . If you do not agree with any part of these terms, please discontinue use of this
            website.
          </p>
        </section>

        <section
          id="about-forza"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            2. About FORZA Financial Services
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            FORZA Financial Services is a financial consulting and business support division
            operating within the FORZA Business Group (
            <span className="italic">
              [Registered Legal Entity Name — To Be Confirmed prior to commercial publication]
            </span>
            ), with its primary market focus in India.
          </p>
        </section>

        <section
          id="scope-of-services"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            3. Scope of Services
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Descriptions of services published on this website—including Accounting &amp;
            Bookkeeping, Taxation &amp; Tax Advisory Services, GST &amp; Regulatory Compliance,
            Business Incorporation, Entity Structuring, Financial Reporting, Outsourced Finance
            Operations, and Business Financial Support—are provided for general informational
            purposes only.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Submitting an enquiry does not establish a client relationship. The exact scope,
            timelines, deliverables, and commercial terms of any engagement are governed exclusively
            by a formal written engagement letter or service agreement executed between FORZA
            Financial Services and the client.
          </p>
        </section>

        <section
          id="client-responsibilities"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            4. Client Responsibilities
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Where FORZA Financial Services is formally engaged, the client is responsible for:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-charcoal-700">
            <li>Designating authorised representatives for instructions and approvals.</li>
            <li>
              Responding promptly to clarifications, reconciliation queries, and sign-off requests.
            </li>
            <li>
              Reviewing draft filings, financial reports, and incorporation documents prior to
              final submission or execution.
            </li>
            <li>
              Maintaining underlying statutory registers and primary business records as required by
              applicable Indian law.
            </li>
          </ul>
        </section>

        <section
          id="information-document-submission"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            5. Information and Document Submission
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Our accounting, taxation, compliance, and reporting work depends on the accuracy,
            completeness, and timeliness of books, invoices, bank statements, tax records, and
            representations supplied by the client. FORZA Financial Services shall not be liable for
            statutory penalties, interest, late fees, reporting discrepancies, or adverse regulatory
            outcomes resulting from incomplete, inaccurate, or delayed information provided by the
            client.
          </p>
        </section>

        <section
          id="fees-charges-payment"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            6. Fees, Charges and Payment Terms
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Service fees, retainer structures, and applicable government or third-party filing
            charges are quoted separately based on assessed scope and complexity, and are governed
            by the relevant engagement agreement. Online payments are not enabled on this website;
            invoices and payment instructions are issued directly to clients in accordance with
            agreed billing milestones.
          </p>
        </section>

        <section
          id="service-engagement-deliverables"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            7. Service Engagement and Deliverables
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Deliverables—such as monthly financial statements, reconciliations, tax computation
            summaries, or incorporation checklists—are prepared strictly for the client&rsquo;s
            internal business use and agreed regulatory purposes. FORZA Financial Services does not
            guarantee specific tax outcomes, commercial performance, funding approvals, or
            regulatory clearances.
          </p>
        </section>

        <section
          id="taxation-regulatory-compliance"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            8. Taxation and Regulatory Compliance
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Statutory compliance obligations—including direct tax filings, GST returns, corporate
            filings, and regulatory disclosures—remain the ultimate legal responsibility of the
            client entity and its directors, partners, or officers. FORZA Financial Services
            provides preparation, reconciliation, and compliance support within the scope defined
            in the executed engagement letter.
          </p>
        </section>

        <section
          id="qualified-professional-services"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            9. Qualified Professional Services
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Where applicable Indian law requires statutory audits, certifications, attestations,
            legal representation, or regulated filings to be performed by a practising Chartered
            Accountant, Company Secretary, Advocate, or other duly licensed professional, such
            regulated functions are performed solely by appropriately authorised and licensed
            practitioners. FORZA Financial Services does not hold itself out as performing
            regulated statutory attestations unless expressly authorised under applicable law.
          </p>
        </section>

        <section
          id="confidentiality"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            10. Confidentiality
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Both parties agree to treat non-public financial, commercial, and operational
            information exchanged during consultations or engagements as confidential, and not to
            disclose such information to unauthorised third parties except as required by law,
            court order, or as expressly authorised for service delivery.
          </p>
        </section>

        <section
          id="intellectual-property"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            11. Intellectual Property Rights
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            All content on this website, including the FORZA Financial Services name, branding,
            text, page layouts, graphics, and proprietary working templates, belongs to FORZA
            Financial Services or its licensors. You may not copy, reproduce, modify, or
            redistribute website materials for commercial use without prior written permission.
          </p>
        </section>

        <section
          id="website-usage"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            12. Website Usage and Restrictions
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            You agree to use this website solely for lawful business enquiries and informational
            purposes. You must not submit automated spam or fraudulent enquiries, attempt
            unauthorised access to administrative portals or underlying systems, introduce malicious
            code, or interfere with website availability.
          </p>
        </section>

        <section
          id="third-party-services-links"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            13. Third-Party Services and External Links
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            This website may include links to external communication channels (such as WhatsApp) or
            third-party websites for your convenience. FORZA Financial Services does not control and
            is not responsible for the availability, accuracy, or terms of third-party platforms.
          </p>
        </section>

        <section
          id="disclaimer"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            14. Disclaimer
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Website materials, service overviews, and Insights articles are provided &ldquo;as
            is&rdquo; for general informational purposes only and do not constitute formal tax,
            legal, accounting, or investment advice. You should seek specific professional guidance
            tailored to your entity&rsquo;s facts before acting on any information published on
            this site.
          </p>
        </section>

        <section
          id="limitation-of-liability"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            15. Limitation of Liability
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            To the maximum extent permitted by applicable Indian law, FORZA Financial Services shall
            not be liable for any indirect, incidental, special, consequential, or loss-of-profit
            damages arising out of or in connection with your use of this website. Any liability
            arising under formal client engagements shall be governed exclusively by the terms and
            limits set forth in the executed engagement agreement.
          </p>
        </section>

        <section
          id="indemnification"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            16. Indemnification
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            You agree to indemnify and hold harmless FORZA Financial Services, its affiliates, and
            its personnel from and against claims, losses, or liabilities arising out of your
            breach of these Terms &amp; Conditions, your unlawful use of this website, or your
            submission of inaccurate, misleading, or unauthorised information.
          </p>
        </section>

        <section
          id="suspension-termination"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            17. Suspension and Termination
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            We reserve the right to restrict or block website access in response to abusive,
            automated, or unlawful activity, and to suspend or terminate contracted services in
            accordance with the applicable engagement agreement, including in cases of non-payment
            or failure to provide essential statutory records.
          </p>
        </section>

        <section
          id="force-majeure"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            18. Force Majeure
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            Neither party shall be liable for delays or failure to perform obligations caused by
            events beyond reasonable control, including natural disasters, government portal or
            GST/income-tax system outages, telecommunications disruptions, or regulatory changes.
          </p>
        </section>

        <section
          id="governing-law"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            19. Governing Law and Jurisdiction
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            These Terms &amp; Conditions shall be governed by and construed in accordance with the
            laws of India, subject to the exclusive jurisdiction of the competent courts at{' '}
            <span className="italic">[City, State, India — To Be Confirmed]</span>.
          </p>
        </section>

        <section
          id="amendments-to-terms"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            20. Amendments to These Terms
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-charcoal-700">
            FORZA Financial Services may revise these Terms &amp; Conditions periodically by
            posting an updated version on this page with a revised &ldquo;Last Updated&rdquo; date.
            Continued use of the website after updates are published constitutes acceptance of the
            revised terms.
          </p>
        </section>

        <section
          id="contact-information"
          className="scroll-mt-28 space-y-3 border-t border-ivory-200 pt-8"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            21. Contact Information
          </h2>
          <div className="rounded-sm border border-ivory-200 bg-ivory-50 p-5 text-sm text-charcoal-700 space-y-1.5">
            <p className="font-semibold text-forest-950">FORZA Financial Services</p>
            <p>
              <strong>Legal Entity:</strong> [Registered Legal Entity Name — To Be Confirmed]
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
            For general enquiries, please visit our{' '}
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
