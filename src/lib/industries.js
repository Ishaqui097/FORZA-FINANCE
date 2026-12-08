export const INDUSTRIES = [
  {
    slug: 'healthcare-life-sciences',
    name: 'Healthcare & Life Sciences',
    iconName: 'HeartPulse',
    summary:
      'Healthcare accounting, financial controls, regulatory documentation, and monthly financial reporting for clinics, diagnostics, and life sciences entities.',
    overview:
      'Healthcare and life sciences organizations operate under strict documentation standards, multi-channel billing cycles, and high procurement volumes. FORZA Financial Services supports hospitals, diagnostic centers, clinics, and life sciences firms with structured accounting, bank reconciliations, internal controls, and disciplined tax compliance.',
    challenges: [
      'Reconciling patient billing, insurance settlements, and pharmacy or lab receipts across multiple bank and payment accounts.',
      'Maintaining accurate documentation and GST treatment across exempt healthcare services versus taxable medical supplies.',
      'Enforcing internal controls over medical equipment procurement, consumables, and vendor disbursements.',
    ],
    businessRequirements: [
      'Clean separation of clinical service revenues, pharmacy/consumable sales, and capital equipment purchases.',
      'Monthly bank and settlement reconciliations to prevent unrecorded insurance or third-party deductions.',
      'Audit-ready voucher trails, internal control matrices, and timely statutory tax filings.',
    ],
    useCases: [
      'Structuring chart of accounts for multi-specialty clinics and diagnostic networks.',
      'Reconciling TPA/insurance settlement batches against bank deposits and general ledger entries.',
      'Reviewing GST input tax credit eligibility and maintaining organized tax documentation.',
    ],
    deliverables: [
      'Monthly Profit & Loss Statement, Balance Sheet, and Cash Flow Statement',
      'Bank and payment-settlement reconciliation schedules',
      'Internal control review and authorization matrix documentation',
      'Periodic GST and direct tax compliance working papers',
    ],
    relevantServices: [
      { category: 'accounting-bookkeeping', slug: 'financial-accounting', name: 'Financial Accounting' },
      { category: 'accounting-bookkeeping', slug: 'bank-account-reconciliation', name: 'Bank & Account Reconciliation' },
      { category: 'accounting-bookkeeping', slug: 'monthly-financial-statements', name: 'Monthly Financial Statements' },
      { category: 'audit-assurance', slug: 'internal-controls', name: 'Internal Controls' },
    ],
    complianceNotes:
      'Healthcare and life sciences entities require meticulous separation of exempt and taxable supplies, along with documented internal controls over billing and procurement.',
    faqs: [
      {
        question: 'How do you handle mixed exempt and taxable healthcare revenues in accounting?',
        answer:
          'We configure dedicated revenue and tax ledger codes so exempt medical services and taxable pharmacy or equipment lines are tracked separately for accurate GST and financial reporting.',
      },
      {
        question: 'Can you reconcile insurance and payment-gateway settlements?',
        answer:
          'Yes. Our Bank & Account Reconciliation workflow matches bank credits and settlement advices against recorded patient/client invoices to resolve deductions or timing variances.',
      },
    ],
  },
  {
    slug: 'technology',
    name: 'Technology',
    iconName: 'Cpu',
    summary:
      'Startup accounting, revenue tracking, monthly financial reporting, and corporate formation for SaaS, IT, and product engineering businesses.',
    overview:
      'Technology companies—from early-stage SaaS startups to established software engineering firms—need clean entity structures, accurate subscription or milestone revenue tracking, and investor-ready monthly financial statements. FORZA helps technology founders and finance teams build scalable accounting and compliance foundations.',
    challenges: [
      'Incorporating the right legal entity and completing foundational registrations ahead of commercial launch or fundraising.',
      'Tracking recurring subscription billing, multi-currency receipts, and software/cloud infrastructure expenses.',
      'Maintaining export-of-services tax documentation and timely GST/direct tax filings with lean internal teams.',
    ],
    businessRequirements: [
      'Guided company formation and business structure advisory aligned with growth plans.',
      'Consistent monthly bookkeeping, bank reconciliations, and clear Profit & Loss and Cash Flow visibility.',
      'Organized GST documentation for domestic SaaS billing and zero-rated export invoices.',
    ],
    useCases: [
      'Incorporating a private limited entity and setting up startup-ready accounting ledgers.',
      'Reconciling payment gateway payouts, foreign currency bank credits, and cloud vendor invoices.',
      'Preparing monthly financial statements for board, founder, or investor reviews.',
    ],
    deliverables: [
      'Incorporation documentation and post-incorporation setup checklist',
      'Monthly Profit & Loss, Balance Sheet, and Cash Flow Statements',
      'Bank and payment-gateway reconciliation reports',
      'GST return preparation, tax documentation, and compliance calendar',
    ],
    relevantServices: [
      { category: 'business-registration-incorporation', slug: 'startup-registration', name: 'Startup Registration' },
      { category: 'accounting-bookkeeping', slug: 'bookkeeping-services', name: 'Bookkeeping Services' },
      { category: 'accounting-bookkeeping', slug: 'monthly-financial-statements', name: 'Monthly Financial Statements' },
      { category: 'gst-regulatory-compliance', slug: 'tax-documentation', name: 'Tax Documentation' },
    ],
    complianceNotes:
      'Technology businesses benefit from clean incorporation records, monthly cash-flow visibility, and properly documented domestic and export tax filings.',
    faqs: [
      {
        question: 'Can FORZA assist before our technology company is incorporated?',
        answer:
          'Yes. Through Corporate Formation & Structuring, we support Business Structure Advisory, Company Formation, and Startup Registration before transitioning into monthly accounting.',
      },
      {
        question: 'Do you prepare monthly financial statements for founder and investor updates?',
        answer:
          'Yes. Monthly Profit & Loss Statements, Balance Sheets, and Cash Flow Statements are a core deliverable of our Accounting & Bookkeeping practice.',
      },
    ],
  },
  {
    slug: 'supply-chain-manufacturing-logistics',
    name: 'Supply Chain, Manufacturing & Logistics',
    iconName: 'Factory',
    summary:
      'Inventory-linked accounting, cost tracking, vendor invoice documentation, and operational financial reporting for industrial and logistics operators.',
    overview:
      'Manufacturing, warehousing, and supply chain businesses manage high volumes of supplier bills, raw material movements, freight charges, and multi-state GST compliance. FORZA provides structured general ledger accounting, reconciliations, and GST audit readiness to keep operations financially transparent.',
    challenges: [
      'Tracking raw material, freight, warehousing, and production expenses across multiple cost heads.',
      'Matching vendor GST invoices against GSTR-2B to protect eligible Input Tax Credit (ITC).',
      'Maintaining tight internal controls over procurement approvals, dispatch documentation, and bank disbursements.',
    ],
    businessRequirements: [
      'Accurate purchase daybooks, cost classification, and general ledger maintenance.',
      'Periodic GST return filing, ITC reconciliation, and GSTR-9 / 9C audit readiness.',
      'Structured internal audit reviews and financial controls across plant and logistics spend.',
    ],
    useCases: [
      'Organizing daily purchase, freight, and operating expense bookkeeping with linked vendor vouchers.',
      'Conducting GST Audit reconciliations across GSTR-1, GSTR-3B, GSTR-2B, and books of accounts.',
      'Delivering monthly financial statements to monitor gross margins and working capital.',
    ],
    deliverables: [
      'General ledger and trial balance maintenance across operating cost heads',
      'Monthly Bank & Account Reconciliation statements',
      'GST compliance schedules, ITC mismatch reports, and return working papers',
      'Internal control assessment and monthly financial statement package',
    ],
    relevantServices: [
      { category: 'accounting-bookkeeping', slug: 'financial-accounting', name: 'Financial Accounting' },
      { category: 'gst-regulatory-compliance', slug: 'gst-compliance', name: 'GST Compliance' },
      { category: 'audit-assurance', slug: 'gst-audit', name: 'GST Audit' },
      { category: 'audit-assurance', slug: 'internal-controls', name: 'Internal Controls' },
    ],
    complianceNotes:
      'Supply chain and manufacturing enterprises depend on accurate supplier documentation, e-way bill/GST reconciliation, and disciplined procurement controls.',
    faqs: [
      {
        question: 'How do you help protect Input Tax Credit for manufacturers and logistics firms?',
        answer:
          'We reconcile purchase registers against GSTR-2B every period and flag missing or mismatched vendor filings before returns are finalized.',
      },
      {
        question: 'Can you review our internal controls over vendor payments and procurement?',
        answer:
          'Yes. Our Internal Controls and Internal Audit services evaluate approval workflows, segregation of duties, and supporting documentation.',
      },
    ],
  },
  {
    slug: 'energy-resources',
    name: 'Energy & Resources',
    iconName: 'Zap',
    summary:
      'Project cost accounting, financial controls, and regulatory documentation for power, renewables, and natural resource enterprises.',
    overview:
      'Energy and resource companies execute capital-intensive projects with long development cycles, contractor billing, and strict statutory oversight. FORZA supports these enterprises with structured financial accounting, project-wise ledger tracking, internal audits, and tax compliance.',
    challenges: [
      'Tracking capital expenditure, contractor milestones, and operating expenses across multiple sites or SPVs.',
      'Ensuring timely statutory audit readiness and documented internal controls over high-value disbursements.',
      'Managing multi-period tax compliance, withholding obligations, and regulatory documentation.',
    ],
    businessRequirements: [
      'Project-segregated general ledgers, verified trial balances, and monthly financial statements.',
      'Structured internal audit and control testing over capital and operational spend.',
      'Centralized compliance monitoring calendars for direct and indirect tax deadlines.',
    ],
    useCases: [
      'Setting up clean entity structures and general ledgers for renewable or utility project companies.',
      'Reconciling contractor advances, escrow/project bank accounts, and capital work-in-progress schedules.',
      'Preparing statutory audit working papers and tax filing documentation.',
    ],
    deliverables: [
      'Project-level trial balance and Monthly Financial Statements',
      'Bank and project-account reconciliation schedules',
      'Internal Audit observations and internal control matrix',
      'Tax compliance calendar and statutory filing working papers',
    ],
    relevantServices: [
      { category: 'business-registration-incorporation', slug: 'company-formation', name: 'Company Formation' },
      { category: 'accounting-bookkeeping', slug: 'financial-accounting', name: 'Financial Accounting' },
      { category: 'audit-assurance', slug: 'internal-audit', name: 'Internal Audit' },
      { category: 'gst-regulatory-compliance', slug: 'compliance-monitoring', name: 'Compliance Monitoring' },
    ],
    complianceNotes:
      'Capital-intensive energy projects require ring-fenced ledger tracking, clear authorization controls, and proactive statutory compliance calendars.',
    faqs: [
      {
        question: 'Can you maintain separate financial records for individual project SPVs?',
        answer:
          'Yes. We structure distinct general ledgers, bank reconciliations, and monthly financial statements for each project entity.',
      },
      {
        question: 'Do you support statutory audit preparation?',
        answer:
          'Yes. We prepare verified trial balances, supporting schedules, and audit working papers, and coordinate with duly licensed statutory auditors where required.',
      },
    ],
  },
  {
    slug: 'oil-gas',
    name: 'Oil & Gas',
    iconName: 'Flame',
    summary:
      'Project accounting, cost management, taxation support, and compliance documentation for upstream, midstream, and downstream operators.',
    overview:
      'Oil and gas operators, equipment suppliers, and engineering contractors face complex joint-venture or contract cost structures, high-value procurement, and rigorous tax and GST compliance. FORZA delivers disciplined financial accounting, tax filing support, and audit readiness tailored to sector operations.',
    challenges: [
      'Classifying high-value equipment, field operations, and contractor costs accurately across project ledgers.',
      'Navigating GST applicability, reverse charge obligations, and tax documentation across multi-state operations.',
      'Maintaining strict internal controls and audit trails for high-value vendor contracts.',
    ],
    businessRequirements: [
      'Accurate general ledger classification, journal entry review, and monthly financial statements.',
      'Disciplined direct tax compliance, advance tax tracking, and return filing support.',
      'Comprehensive GST compliance, ITC verification, and statutory audit readiness.',
    ],
    useCases: [
      'Reconciling multi-bank operating accounts and high-value vendor disbursements.',
      'Preparing periodic tax compliance schedules and supporting documentation for returns.',
      'Executing internal control reviews over procurement and contract billing.',
    ],
    deliverables: [
      'Verified Trial Balance and Monthly Financial Statements',
      'Tax Compliance calendar and Tax Filing Support working papers',
      'GST Compliance and GST Audit reconciliation schedules',
      'Internal Audit and control testing reports',
    ],
    relevantServices: [
      { category: 'accounting-bookkeeping', slug: 'financial-accounting', name: 'Financial Accounting' },
      { category: 'taxation-tax-advisory', slug: 'tax-compliance', name: 'Tax Compliance' },
      { category: 'taxation-tax-advisory', slug: 'tax-filing-support', name: 'Tax Filing Support' },
      { category: 'audit-assurance', slug: 'statutory-audit', name: 'Statutory Audit' },
    ],
    complianceNotes:
      'Oil and gas engagements demand rigorous cost classification, documented tax working papers, and strict adherence to statutory filing timelines.',
    faqs: [
      {
        question: 'How does FORZA support taxation for oil and gas service companies?',
        answer:
          'We provide ongoing Tax Compliance calendars, advance tax tracking, and Tax Filing Support backed by reconciled general ledgers and supporting schedules.',
      },
      {
        question: 'Can you assist with multi-state GST registrations and reconciliations?',
        answer:
          'Yes. Our GST & Regulatory Compliance practice supports threshold assessment, registration documentation, periodic returns, and ITC reconciliation.',
      },
    ],
  },
  {
    slug: 'telecommunications-media-entertainment',
    name: 'Telecommunications, Media & Entertainment',
    iconName: 'Radio',
    summary:
      'Revenue accounting, expense management, monthly financial reporting, and compliance support for telecom, digital media, and production firms.',
    overview:
      'Telecommunications, media, and entertainment businesses manage high-frequency customer or advertiser billing, production budgets, agency commissions, and multi-channel settlements. FORZA helps these organizations maintain clean daily bookkeeping, reconciled accounts, and timely tax compliance.',
    challenges: [
      'Reconciling high-volume subscription, advertising, or distribution receipts across payment gateways and bank accounts.',
      'Tracking production, talent, and agency expenses with complete supporting vouchers and withholding tax documentation.',
      'Managing timely GST return filings across digital services, licensing, and media production.',
    ],
    businessRequirements: [
      'Consistent daily bookkeeping and categorization of production, marketing, and operating expenses.',
      'Monthly bank and gateway reconciliations to verify net collections and platform fees.',
      'Clear monthly Profit & Loss, Balance Sheet, and Cash Flow reporting alongside GST compliance.',
    ],
    useCases: [
      'Categorizing project/production expenses and maintaining organized digital voucher archives.',
      'Reconciling ad-network, OTT, or telecom billing settlements against bank deposits.',
      'Preparing monthly GST returns and maintaining tax documentation for input credits.',
    ],
    deliverables: [
      'Categorized sales, purchase, and expense daybooks',
      'Monthly Bank & Account Reconciliation statements',
      'Monthly Financial Statements (P&L, Balance Sheet, Cash Flow)',
      'Periodic GST Return Filing and Tax Documentation packs',
    ],
    relevantServices: [
      { category: 'accounting-bookkeeping', slug: 'bookkeeping-services', name: 'Bookkeeping Services' },
      { category: 'accounting-bookkeeping', slug: 'bank-account-reconciliation', name: 'Bank & Account Reconciliation' },
      { category: 'accounting-bookkeeping', slug: 'monthly-financial-statements', name: 'Monthly Financial Statements' },
      { category: 'gst-regulatory-compliance', slug: 'gst-return-filing', name: 'GST Return Filing' },
    ],
    complianceNotes:
      'Media and telecom operators benefit from disciplined voucher documentation, payment-gateway reconciliations, and accurate indirect tax classification.',
    faqs: [
      {
        question: 'Can you handle high-volume digital billing and gateway reconciliations?',
        answer:
          'Yes. Our Bank & Account Reconciliation service matches settlement reports, platform deductions, and bank credits against recorded revenue.',
      },
      {
        question: 'How do you track project-by-project production expenses?',
        answer:
          'We configure expense categories and cost tags within your bookkeeping and general ledger so each production or campaign is clearly tracked.',
      },
    ],
  },
  {
    slug: 'automotive-transportation',
    name: 'Automotive & Transportation',
    iconName: 'Truck',
    summary:
      'Fleet-related accounting, operational cost tracking, inventory-linked accounting, and financial reporting for mobility, dealership, and transport firms.',
    overview:
      'Automotive dealers, fleet operators, and transportation businesses manage continuous fuel, maintenance, lease, and spare-parts expenses alongside multi-location GST and tax obligations. FORZA delivers structured bookkeeping, reconciliations, monthly financial statements, and compliance monitoring.',
    challenges: [
      'Tracking fleet operating costs—fuel, maintenance, tolls, and insurance—across multiple vehicles or routes.',
      'Reconciling spare-parts purchases, dealership or freight billing, and multi-account bank transactions.',
      'Maintaining timely GST compliance and input tax credit documentation across transport and automotive services.',
    ],
    businessRequirements: [
      'Disciplined daily bookkeeping for fleet expenses, freight receipts, and supplier invoices.',
      'Monthly bank reconciliations and accurate general ledger classification of capital versus operating fleet costs.',
      'Reliable monthly financial statements and proactive GST/direct tax compliance monitoring.',
    ],
    useCases: [
      'Recording daily trip/fleet receipts, fuel/repair bills, and vendor payments with clean categorization.',
      'Reconciling FASTag, fuel-card, and bank statements against general ledger accounts.',
      'Delivering monthly Profit & Loss and Cash Flow statements to evaluate fleet and route profitability.',
    ],
    deliverables: [
      'Categorized fleet and operational expense daybooks',
      'Monthly Bank & Account Reconciliation statements',
      'Monthly Profit & Loss, Balance Sheet, and Cash Flow Statements',
      'GST Compliance working papers and Compliance Monitoring calendar',
    ],
    relevantServices: [
      { category: 'accounting-bookkeeping', slug: 'bookkeeping-services', name: 'Bookkeeping Services' },
      { category: 'accounting-bookkeeping', slug: 'bank-account-reconciliation', name: 'Bank & Account Reconciliation' },
      { category: 'accounting-bookkeeping', slug: 'monthly-financial-statements', name: 'Monthly Financial Statements' },
      { category: 'gst-regulatory-compliance', slug: 'gst-compliance', name: 'GST Compliance' },
    ],
    complianceNotes:
      'Automotive and transport businesses require accurate separation of capital fleet assets from operating maintenance costs, backed by clean GST documentation.',
    faqs: [
      {
        question: 'Can you track fleet and vehicle-level operating expenses in our books?',
        answer:
          'Yes. We structure expense categorization and ledger tagging so fuel, repairs, insurance, and lease costs are clearly visible in monthly reporting.',
      },
      {
        question: 'Do you support GST compliance for transport and automotive businesses?',
        answer:
          'Yes. We support GST registration, periodic return preparation, ITC reconciliation, and organized tax documentation.',
      },
    ],
  },
];

export function getIndustryBySlug(slug) {
  return INDUSTRIES.find((ind) => ind.slug === slug) || null;
}
