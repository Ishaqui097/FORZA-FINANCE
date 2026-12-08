export const DEFAULT_SITE_SETTINGS = {
  brand_name: 'FORZA Financial Services',
  brand_tagline: 'Financial Clarity. Business Confidence.',
  primary_jurisdiction: 'India',
  supported_jurisdictions: 'India (Primary), United States, United Kingdom, United Arab Emirates',
  contact_email: 'syedishaqui097@gmail.com / ajmalmunawari15@gmail.com',
  contact_phone: '+91 6281057634 / +91 9014810154',
  whatsapp_number: '916281057634',
  office_address: 'Registered Office Address — Configurable via Admin Settings',
  regulatory_disclaimer:
    'FORZA Financial Services provides financial consulting, accounting support, and business advisory services. Specific statutory audits, attestations, or regulated filings are performed only where duly authorized under applicable local law or through appropriately licensed professionals.',
  about_overview:
    'FORZA Financial Services is an independent financial consulting and business advisory practice within the FORZA Business Group. We partner with founders, finance leaders, and growing enterprises to bring structure to accounting, clarity to taxation, and discipline to regulatory compliance.',
  about_mission:
    'To deliver structured, transparent, and dependable financial advisory that enables businesses to operate with clarity and confidence.',
  about_vision:
    'To be a trusted financial and regulatory advisory partner for growth-oriented enterprises across India and international markets.',
  about_values: JSON.stringify([
    {
      title: 'Integrity & Independence',
      description: 'Objective financial guidance grounded in accuracy, ethics, and regulatory respect.',
    },
    {
      title: 'Clarity Over Complexity',
      description: 'Translating intricate tax, accounting, and statutory rules into actionable decisions.',
    },
    {
      title: 'Structured Execution',
      description: 'Consistent processes, documented controls, and dependable compliance calendars.',
    },
    {
      title: 'Client Confidentiality',
      description: 'Strict stewardship of sensitive financial records, filings, and corporate data.',
    },
  ]),
  leadership_section_enabled: 'false',
};

export const SERVICE_CATEGORIES = [
  {
    slug: 'business-registration-incorporation',
    name: 'Corporate Formation & Structuring',
    shortName: 'Corporate Formation & Structuring',
    tagline: 'Sound entity foundations for startups, domestic enterprises, and market entrants.',
    summary:
      'Guided entity selection, incorporation documentation, and structural setup to launch your business on a compliant footing.',
    iconName: 'Building2',
    services: [
      {
        slug: 'company-formation',
        name: 'Company Formation',
        shortDescription:
          'End-to-end coordination for incorporating private limited companies, LLPs, and corporate entities.',
      },
      {
        slug: 'business-structure-advisory',
        name: 'Business Structure Advisory',
        shortDescription:
          'Comparative evaluation of legal structures based on liability, governance, taxation, and capital plans.',
      },
      {
        slug: 'incorporation-support',
        name: 'Incorporation Support',
        shortDescription:
          'Documentation preparation, charter drafting coordination, and post-incorporation setup checklists.',
      },
      {
        slug: 'startup-registration',
        name: 'Startup Registration',
        shortDescription:
          'Dedicated formation and registration workflows tailored to early-stage and venture-backed founders.',
      },
    ],
  },
  {
    slug: 'accounting-bookkeeping',
    name: 'Accounting & Bookkeeping',
    shortName: 'Accounting & Bookkeeping',
    tagline: 'Disciplined transaction recording, reconciled ledgers, and monthly financial statements.',
    summary:
      'Structured day-to-day bookkeeping, general ledger accounting, bank reconciliations, and monthly financial statements designed for clarity and audit readiness.',
    iconName: 'BookOpenCheck',
    services: [
      {
        slug: 'financial-accounting',
        name: 'Financial Accounting',
        shortDescription:
          'Recording, classifying and maintaining financial transactions, journal entries, general ledger and trial balance.',
      },
      {
        slug: 'bookkeeping-services',
        name: 'Bookkeeping Services',
        shortDescription:
          'Daily recording of sales, purchases, expenses, receipts and payments, including transaction categorization and documentation.',
      },
      {
        slug: 'bank-account-reconciliation',
        name: 'Bank & Account Reconciliation',
        shortDescription:
          'Bank statement matching, ledger reconciliation, discrepancy identification and resolution of unreconciled transactions.',
      },
      {
        slug: 'monthly-financial-statements',
        name: 'Monthly Financial Statements',
        shortDescription:
          'Preparation of monthly Profit & Loss Statements, Balance Sheets and Cash Flow Statements to present financial position and performance.',
        isHighlighted: true,
        highlightLabel: 'Key Deliverable',
      },
    ],
  },
  {
    slug: 'gst-regulatory-compliance',
    name: 'GST & Regulatory Compliance',
    shortName: 'GST & Regulatory',
    tagline: 'Disciplined indirect tax compliance and regulatory documentation management.',
    summary:
      'Comprehensive GST registration, periodic return preparation, reconciliation, and regulatory filing support designed to prevent compliance gaps.',
    iconName: 'FileCheck2',
    services: [
      {
        slug: 'gst-registration',
        name: 'GST Registration',
        shortDescription:
          'Assessment of registration thresholds, multi-state requirements, and application documentation.',
      },
      {
        slug: 'gst-return-filing',
        name: 'GST Return Filing',
        shortDescription:
          'Timely preparation and reconciliation support for periodic indirect tax returns and annual summaries.',
      },
      {
        slug: 'gst-compliance',
        name: 'GST Compliance',
        shortDescription:
          'Input tax credit reconciliation, invoicing reviews, and ongoing indirect tax health checks.',
      },
      {
        slug: 'compliance-monitoring',
        name: 'Compliance Monitoring',
        shortDescription:
          'Centralized compliance calendars and milestone tracking to mitigate late-filing risks.',
      },
      {
        slug: 'tax-documentation',
        name: 'Tax Documentation',
        shortDescription:
          'Organized maintenance of tax invoices, credit notes, working papers, and audit trails.',
      },
    ],
  },
  {
    slug: 'audit-assurance',
    name: 'Audit & Assurance',
    shortName: 'Audit & Assurance',
    tagline: 'Independent risk evaluation, internal controls, and assurance readiness.',
    summary:
      'Objective internal audit reviews, statutory audit readiness, risk assessments, and internal control frameworks conducted in alignment with applicable authorization requirements.',
    iconName: 'ShieldCheck',
    services: [
      {
        slug: 'internal-audit',
        name: 'Internal Audit',
        shortDescription:
          'Systematic evaluation of operational processes, financial controls, and compliance adherence.',
      },
      {
        slug: 'statutory-audit',
        name: 'Statutory Audit',
        shortDescription:
          'Statutory audit coordination and readiness support (performed by duly licensed practitioners where required).',
      },
      {
        slug: 'gst-audit',
        name: 'GST Audit',
        shortDescription:
          'Comprehensive review of GST returns, input tax credit reconciliations, tax invoices, and annual reconciliation readiness.',
      },
      {
        slug: 'internal-controls',
        name: 'Internal Controls',
        shortDescription:
          'Design and testing of authorization matrices, segregation of duties, and financial safeguards.',
      },
    ],
  },
  {
    slug: 'taxation-tax-advisory',
    name: 'Taxation & Filing Support',
    shortName: 'Taxation & Filing Support',
    tagline: 'Structured tax planning, compliance, and advisory aligned with applicable law.',
    summary:
      'Comprehensive corporate and individual tax advisory, proactive tax planning, and disciplined filing support tailored to your operating jurisdiction.',
    iconName: 'Landmark',
    services: [
      {
        slug: 'tax-compliance',
        name: 'Tax Compliance',
        shortDescription:
          'Ongoing compliance calendars, advance tax tracking, and statutory reporting readiness.',
      },
      {
        slug: 'tax-filing-support',
        name: 'Tax Filing Support',
        shortDescription:
          'Accurate preparation, reconciliation, and documentation support for periodic and annual tax returns.',
      },
    ],
  },
];

export function getCategoryBySlug(categorySlug) {
  return SERVICE_CATEGORIES.find((cat) => cat.slug === categorySlug) || null;
}

export function getServiceBySlugs(categorySlug, serviceSlug) {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return null;
  const service = category.services.find((srv) => srv.slug === serviceSlug) || null;
  if (!service) return null;
  return { category, service };
}

const ACCOUNTING_SERVICE_DETAILS = {
  'financial-accounting': {
    heroHeadline: 'Financial Accounting',
    overview:
      'Recording, classifying and maintaining financial transactions, journal entries, general ledger and trial balance. While bookkeeping captures day-to-day source transactions, financial accounting structures those records into an accurate, standards-aligned general ledger.',
    challenges: [
      'Inconsistent chart-of-accounts mapping that distorts revenue, cost, and balance sheet classifications.',
      'Unreviewed manual journal entries or missing period-end accruals and adjustments.',
      'Trial balances that require heavy cleanup before statutory review or tax preparation.',
    ],
    howWeHelp:
      'We structure and maintain your chart of accounts, post reviewed journal entries, and verify ledger classifications so your trial balance accurately reflects your financial position at every period close.',
    engagementProcess: [
      {
        step: '01',
        title: 'Chart of Accounts Review',
        description: 'Align account hierarchies and classification rules with your business model and reporting standards.',
      },
      {
        step: '02',
        title: 'Journal & Ledger Posting',
        description: 'Record adjusting entries, accruals, prepayments, and depreciation schedules with supporting documentation.',
      },
      {
        step: '03',
        title: 'Trial Balance Verification',
        description: 'Review debit/credit integrity, inter-account movements, and ledger-level variances.',
      },
      {
        step: '04',
        title: 'Period-Close Sign-Off',
        description: 'Deliver a clean, locked trial balance ready for financial statement preparation and statutory review.',
      },
    ],
    deliverables: [
      'Structured Chart of Accounts and accounting classification guide',
      'Reviewed journal entry register with supporting schedules',
      'General ledger maintenance and period-end adjustments',
      'Verified Trial Balance at each monthly or annual close',
    ],
    faqs: [
      {
        question: 'How does Financial Accounting differ from Bookkeeping Services?',
        answer:
          'Bookkeeping focuses on daily recording and categorization of sales, purchases, expenses, receipts, and payments. Financial Accounting governs general ledger structure, journal adjustments, and trial balance integrity.',
      },
      {
        question: 'Which accounting frameworks do you support?',
        answer:
          'Our primary practice supports Indian accounting standards (Ind AS / AS), with configurable workflows adaptable for US GAAP, UK GAAP, and IFRS.',
      },
    ],
  },
  'bookkeeping-services': {
    heroHeadline: 'Bookkeeping Services',
    overview:
      'Daily recording of sales, purchases, expenses, receipts and payments, including transaction categorization and documentation. Reliable bookkeeping provides the clean source data that downstream accounting, reconciliation, and financial statements depend on.',
    challenges: [
      'Backlogs of unrecorded invoices, receipts, and expense vouchers piling up until quarter-end.',
      'Inconsistent expense categorization that obscures true operating costs.',
      'Missing source documentation that creates friction during tax filings or audits.',
    ],
    howWeHelp:
      'We establish a disciplined daily or weekly recording cadence—capturing sales invoices, supplier bills, expense claims, receipts, and payments with clear categorization and linked digital documentation.',
    engagementProcess: [
      {
        step: '01',
        title: 'Document & Feed Setup',
        description: 'Establish secure channels for invoices, receipts, and expense vouchers.',
      },
      {
        step: '02',
        title: 'Daily Transaction Entry',
        description: 'Record sales, purchases, expenses, receipts, and payments promptly.',
      },
      {
        step: '03',
        title: 'Categorization & Tagging',
        description: 'Classify every entry accurately by expense head, tax code, and cost center.',
      },
      {
        step: '04',
        title: 'Voucher Archival',
        description: 'Maintain an organized digital trail linking entries to source documents.',
      },
    ],
    deliverables: [
      'Up-to-date sales, purchase, and expense daybooks',
      'Categorized receipts and payments register',
      'Organized digital documentation and voucher archive',
      'Weekly or monthly transaction exception log for missing bills',
    ],
    faqs: [
      {
        question: 'What is included in day-to-day bookkeeping?',
        answer:
          'Daily recording of sales, purchases, operating expenses, customer receipts, and vendor payments, along with consistent categorization and supporting documentation.',
      },
      {
        question: 'Can you work with our existing accounting software?',
        answer:
          'Yes. We adapt to your existing cloud or desktop accounting system and establish standardized entry and documentation workflows.',
      },
    ],
  },
  'bank-account-reconciliation': {
    heroHeadline: 'Bank & Account Reconciliation',
    overview:
      'Bank statement matching, ledger reconciliation, discrepancy identification and resolution of unreconciled transactions. Regular reconciliation ensures your accounting books match actual bank and payment balances without silent errors.',
    challenges: [
      'Timing differences, bank charges, or duplicate entries causing ledger balances to drift from bank statements.',
      'Unidentified deposits or uncleared payments remaining unresolved across multiple months.',
      'Payment gateway, credit card, or multi-account transfers lacking clear matching trails.',
    ],
    howWeHelp:
      'We systematically match bank statements and sub-ledger records against your general ledger, investigate every variance, and resolve unreconciled items so cash and control balances remain accurate.',
    engagementProcess: [
      {
        step: '01',
        title: 'Statement & Ledger Extraction',
        description: 'Collect bank statements, gateway settlement reports, and corresponding ledger extracts.',
      },
      {
        step: '02',
        title: 'Line-by-Line Matching',
        description: 'Match cleared deposits, withdrawals, fees, and transfers against recorded entries.',
      },
      {
        step: '03',
        title: 'Discrepancy Investigation',
        description: 'Isolate timing differences, missing entries, bank charges, and posting errors.',
      },
      {
        step: '04',
        title: 'Resolution & Sign-Off',
        description: 'Post correcting entries and issue a formal reconciliation statement.',
      },
    ],
    deliverables: [
      'Monthly Bank Reconciliation Statements (BRS) for all operating accounts',
      'Ageing schedule of uncleared cheques, deposits in transit, and pending items',
      'Discrepancy and resolution log for unreconciled transactions',
      'Reconciled cash and bank control balances',
    ],
    faqs: [
      {
        question: 'How often should bank and account reconciliations be performed?',
        answer:
          'Monthly reconciliation is essential before closing books and preparing Monthly Financial Statements; high-volume businesses often benefit from weekly matching.',
      },
      {
        question: 'Do you reconcile multiple bank accounts and payment gateways?',
        answer:
          'Yes. We reconcile operating bank accounts, corporate cards, and settlement accounts to ensure complete cash visibility.',
      },
    ],
  },
  'monthly-financial-statements': {
    heroHeadline: 'Monthly Financial Statements',
    overview:
      'Preparation of monthly Profit & Loss Statements, Balance Sheets and Cash Flow Statements to present financial position and performance. As a core deliverable of our accounting practice, these statements give founders, directors, and stakeholders clear monthly visibility into profitability, liquidity, and net worth.',
    challenges: [
      'Relying only on year-end financial statements, leaving leadership blind to monthly margin or cash shifts.',
      'Informal spreadsheets that omit balance sheet movements or true cash flow drivers.',
      'Inconsistent statement formatting that complicates board reviews or lender discussions.',
    ],
    howWeHelp:
      'Building on reconciled ledgers and verified trial balances, we prepare structured monthly Profit & Loss Statements, Balance Sheets, and Cash Flow Statements on a predictable monthly schedule.',
    engagementProcess: [
      {
        step: '01',
        title: 'Pre-Statement Close Check',
        description: 'Confirm bookkeeping, bank reconciliations, and trial balance adjustments are complete.',
      },
      {
        step: '02',
        title: 'Statement Compilation',
        description: 'Prepare the monthly Profit & Loss Statement, Balance Sheet, and Cash Flow Statement.',
      },
      {
        step: '03',
        title: 'Variance & Consistency Review',
        description: 'Cross-check period-over-period movements, working capital, and cash bridges.',
      },
      {
        step: '04',
        title: 'Executive Delivery',
        description: 'Deliver the finalized monthly financial statement package for leadership and stakeholder review.',
      },
    ],
    deliverables: [
      'Monthly Profit & Loss Statement (Income Statement)',
      'Monthly Balance Sheet (Statement of Financial Position)',
      'Monthly Cash Flow Statement (Operating, Investing & Financing)',
      'Supporting schedules for key asset, liability, and equity balances',
    ],
    faqs: [
      {
        question: 'Why are Monthly Financial Statements highlighted as a key deliverable?',
        answer:
          'Waiting until year-end for financial statements delays critical decisions. Monthly P&L, Balance Sheet, and Cash Flow statements provide timely visibility into profitability, working capital, and cash position.',
      },
      {
        question: 'How do Monthly Financial Statements differ from Financial Accounting?',
        answer:
          'Financial Accounting maintains the underlying general ledger and trial balance, whereas Monthly Financial Statements synthesize that verified ledger into formal Profit & Loss, Balance Sheet, and Cash Flow reports.',
      },
    ],
  },
  'gst-audit': {
    heroHeadline: 'GST Audit',
    overview:
      'Comprehensive review of GST returns, input tax credit (ITC) reconciliations, outward supply registers, and annual reconciliation statements to verify indirect tax accuracy and audit readiness.',
    challenges: [
      'Discrepancies across GSTR-1, GSTR-3B, GSTR-2B, GSTR-9, GSTR-9C, and books of accounts creating ITC and annual reconciliation exposure.',
      'Unreconciled credit/debit notes, reverse charge mechanism (RCM) entries, or HSN/SAC classification errors.',
      'Incomplete vendor tax documentation and e-way bill / e-invoice trails ahead of departmental or statutory review.',
    ],
    howWeHelp:
      'We conduct a structured reconciliation across your books, outward/inward registers, and GST portal filings—identifying ITC mismatches, RCM gaps, and turnover variances so your GST records and annual reconciliation statements (GSTR-9 / 9C) are complete and defensible.',
    engagementProcess: [
      {
        step: '01',
        title: 'Data & Return Extraction',
        description: 'Gather books of accounts, GSTR-1, GSTR-3B, GSTR-2B, and electronic credit/cash ledger statements.',
      },
      {
        step: '02',
        title: 'Turnover & ITC Reconciliation',
        description: 'Reconcile book turnover against reported taxable supplies and match eligible ITC against GSTR-2B.',
      },
      {
        step: '03',
        title: 'Compliance & RCM Testing',
        description: 'Verify RCM liabilities, blocked credits, HSN summaries, and e-invoicing/e-way bill adherence.',
      },
      {
        step: '04',
        title: 'Audit Findings & Working Papers',
        description: 'Deliver a structured reconciliation pack, variance summary, and corrective action checklist.',
      },
    ],
    deliverables: [
      'Books-to-GST portal turnover reconciliation schedule',
      'Input Tax Credit (ITC) vs. GSTR-2B variance and eligibility report',
      'Reverse Charge Mechanism (RCM) and blocked-credit review working papers',
      'Annual GST reconciliation readiness summary and corrective action log',
    ],
    faqs: [
      {
        question: 'What does a GST Audit review cover?',
        answer:
          'It covers reconciliation of outward supplies, inward supplies, Input Tax Credit (GSTR-2B vs. books), reverse charge obligations, credit/debit notes, and annual return/reconciliation statement readiness.',
      },
      {
        question: 'Who performs statutory GST attestations where required?',
        answer:
          'FORZA provides GST audit readiness, reconciliation, and review support; any statutory certification or attestation required by law is coordinated through duly authorized professionals.',
      },
    ],
  },
};

export function buildDefaultServicePageContent(category, service) {
  const custom = ACCOUNTING_SERVICE_DETAILS[service.slug];
  if (custom) {
    return {
      ...custom,
      jurisdictionNote:
        'Applicable accounting standards and reporting formats depend on your operating jurisdiction (India primary; configurable for USA, UK, UAE, and international markets).',
    };
  }
  return {
    heroHeadline: service.name,
    overview: `${service.shortDescription} Within our ${category.name} practice, FORZA Financial Services delivers structured, transparent support tailored to your business scale and operating jurisdiction.`,
    challenges: [
      'Evolving statutory rules and interpretation nuances that create uncertainty for leadership teams.',
      'Fragmented financial documentation and manual reconciliations leading to delayed filings or reporting.',
      'Lack of clear internal ownership and structured compliance calendars across business functions.',
    ],
    howWeHelp: `We begin by reviewing your current financial records, entity structure, and applicable regulatory obligations. Our team establishes a clear scope, documentation checklist, and milestone calendar so every deliverable under ${service.name} is executed accurately and on schedule.`,
    engagementProcess: [
      {
        step: '01',
        title: 'Discovery & Scope Assessment',
        description: 'Review your business model, jurisdiction, existing records, and immediate priorities.',
      },
      {
        step: '02',
        title: 'Documentation & Gap Analysis',
        description: 'Identify missing records, reconciliation variances, or compliance exposures.',
      },
      {
        step: '03',
        title: 'Structured Execution',
        description: 'Deliver reconciliations, filings, or advisory memos with clear review checkpoints.',
      },
      {
        step: '04',
        title: 'Ongoing Monitoring',
        description: 'Maintain calendar discipline and proactive updates as regulations or operations evolve.',
      },
    ],
    deliverables: [
      'Initial diagnostic summary and compliance checklist',
      `Structured ${service.name} working papers and schedules`,
      'Clear executive summary of findings, obligations, and next steps',
      'Ongoing calendar milestones and documentation archive',
    ],
    faqs: [
      {
        question: `Who is ${service.name} designed for?`,
        answer:
          'This engagement is structured for startups, SMEs, and established enterprises seeking dependable, documented execution and clear advisory.',
      },
      {
        question: 'How are jurisdictional requirements handled?',
        answer:
          'Our primary practice focus is India, with configurable workflows adaptable to cross-border operations in the USA, UK, UAE, and other jurisdictions.',
      },
      {
        question: 'What information is needed to get started?',
        answer:
          'After an initial consultation, we provide a tailored onboarding checklist covering entity details, prior filings, and accounting records.',
      },
    ],
    jurisdictionNote:
      'Applicable statutory scope, filing formats, and professional authorization requirements depend on your operating jurisdiction (India primary; configurable for international markets).',
  };
}
