-- FORZA Financial Services — Supabase Cloud Schema & Row Level Security (RLS)
-- Run this script once in your Supabase SQL Editor.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Admin Users
CREATE TABLE IF NOT EXISTS admin_users (
  id BIGSERIAL PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role VARCHAR(40) NOT NULL DEFAULT 'ADVISOR' CHECK (role IN ('SUPER_ADMIN', 'ADVISOR', 'CONTENT_EDITOR')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Service Categories & Services
CREATE TABLE IF NOT EXISTS service_categories (
  id BIGSERIAL PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(150) NOT NULL,
  short_name VARCHAR(100) NOT NULL,
  tagline VARCHAR(255),
  summary TEXT,
  icon_name VARCHAR(60),
  display_order INT NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS services (
  id BIGSERIAL PRIMARY KEY,
  category_id BIGINT NOT NULL REFERENCES service_categories(id) ON DELETE CASCADE,
  slug VARCHAR(120) NOT NULL,
  name VARCHAR(150) NOT NULL,
  short_description TEXT,
  display_order INT NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (category_id, slug)
);

CREATE TABLE IF NOT EXISTS service_pages (
  id BIGSERIAL PRIMARY KEY,
  service_id BIGINT NOT NULL UNIQUE REFERENCES services(id) ON DELETE CASCADE,
  hero_headline VARCHAR(200),
  overview TEXT,
  challenges_json JSONB DEFAULT '[]'::jsonb,
  how_we_help TEXT,
  engagement_process_json JSONB DEFAULT '[]'::jsonb,
  deliverables_json JSONB DEFAULT '[]'::jsonb,
  faqs_json JSONB DEFAULT '[]'::jsonb,
  jurisdiction_note TEXT,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Industries
CREATE TABLE IF NOT EXISTS industries (
  id BIGSERIAL PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(150) NOT NULL,
  summary TEXT,
  display_order INT NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS industry_pages (
  id BIGSERIAL PRIMARY KEY,
  industry_id BIGINT NOT NULL UNIQUE REFERENCES industries(id) ON DELETE CASCADE,
  hero_headline VARCHAR(200),
  overview TEXT,
  challenges_json JSONB DEFAULT '[]'::jsonb,
  compliance_notes TEXT,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Enquiries & Activity Log
CREATE TABLE IF NOT EXISTS enquiries (
  id BIGSERIAL PRIMARY KEY,
  reference_code VARCHAR(32) NOT NULL UNIQUE,
  full_name VARCHAR(150) NOT NULL,
  business_email VARCHAR(160) NOT NULL,
  phone_number VARCHAR(30) NOT NULL,
  company_name VARCHAR(160) NOT NULL,
  country VARCHAR(80) NOT NULL,
  service_required VARCHAR(160) NOT NULL,
  business_type VARCHAR(100) NOT NULL,
  message TEXT NOT NULL,
  source_page VARCHAR(255),
  enquiry_type VARCHAR(30) NOT NULL CHECK (enquiry_type IN ('CONSULTATION', 'QUOTE', 'CONTACT', 'SERVICE')),
  consent_given BOOLEAN NOT NULL CHECK (consent_given = TRUE),
  status VARCHAR(30) NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW', 'IN_REVIEW', 'CONTACTED', 'QUALIFIED', 'CLOSED', 'SPAM')),
  assigned_to BIGINT REFERENCES admin_users(id) ON DELETE SET NULL,
  submission_fingerprint VARCHAR(64) NOT NULL,
  ip_address VARCHAR(64),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status_created ON enquiries(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiries_fingerprint ON enquiries(submission_fingerprint, created_at DESC);

CREATE TABLE IF NOT EXISTS enquiry_activities (
  id BIGSERIAL PRIMARY KEY,
  enquiry_id BIGINT NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
  actor_name VARCHAR(120) NOT NULL DEFAULT 'System',
  activity_type VARCHAR(50) NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Insights / Blog
CREATE TABLE IF NOT EXISTS blog_categories (
  id BIGSERIAL PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  description VARCHAR(255),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id BIGSERIAL PRIMARY KEY,
  category_id BIGINT REFERENCES blog_categories(id) ON DELETE SET NULL,
  slug VARCHAR(160) NOT NULL UNIQUE,
  title VARCHAR(220) NOT NULL,
  excerpt TEXT,
  content_markdown TEXT NOT NULL,
  cover_image_url VARCHAR(500),
  read_time_minutes INT NOT NULL DEFAULT 4,
  status VARCHAR(20) NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Media, Settings & SEO
CREATE TABLE IF NOT EXISTS media_assets (
  id BIGSERIAL PRIMARY KEY,
  file_name VARCHAR(255) NOT NULL,
  storage_url VARCHAR(600) NOT NULL,
  alt_text VARCHAR(255),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS website_settings (
  id BIGSERIAL PRIMARY KEY,
  setting_key VARCHAR(120) NOT NULL UNIQUE,
  setting_value TEXT,
  setting_group VARCHAR(60) NOT NULL DEFAULT 'GENERAL',
  is_public BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS seo_metadata (
  id BIGSERIAL PRIMARY KEY,
  route_path VARCHAR(255) NOT NULL UNIQUE,
  meta_title VARCHAR(160),
  meta_description VARCHAR(320),
  canonical_url VARCHAR(500),
  robots_directive VARCHAR(60) DEFAULT 'index,follow',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- Sensitive tables (enquiries, enquiry_activities, admin_users, media_assets)
-- have NO public policies — only server-side service_role can access them.
-- ============================================================
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE industries ENABLE ROW LEVEL SECURITY;
ALTER TABLE industry_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiry_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_metadata ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read published categories" ON service_categories;
CREATE POLICY "Public read published categories" ON service_categories FOR SELECT USING (is_published = TRUE);
DROP POLICY IF EXISTS "Public read published services" ON services;
CREATE POLICY "Public read published services" ON services FOR SELECT USING (is_published = TRUE);
DROP POLICY IF EXISTS "Public read published service pages" ON service_pages;
CREATE POLICY "Public read published service pages" ON service_pages FOR SELECT USING (is_published = TRUE);
DROP POLICY IF EXISTS "Public read published industries" ON industries;
CREATE POLICY "Public read published industries" ON industries FOR SELECT USING (is_published = TRUE);
DROP POLICY IF EXISTS "Public read published industry pages" ON industry_pages;
CREATE POLICY "Public read published industry pages" ON industry_pages FOR SELECT USING (is_published = TRUE);
DROP POLICY IF EXISTS "Public read blog categories" ON blog_categories;
CREATE POLICY "Public read blog categories" ON blog_categories FOR SELECT USING (TRUE);
DROP POLICY IF EXISTS "Public read published blog posts" ON blog_posts;
CREATE POLICY "Public read published blog posts" ON blog_posts FOR SELECT USING (status = 'PUBLISHED');
DROP POLICY IF EXISTS "Public read public settings" ON website_settings;
CREATE POLICY "Public read public settings" ON website_settings FOR SELECT USING (is_public = TRUE);
DROP POLICY IF EXISTS "Public read seo metadata" ON seo_metadata;
CREATE POLICY "Public read seo metadata" ON seo_metadata FOR SELECT USING (TRUE);

-- ============================================================
-- SEED INITIAL DATA
-- ============================================================
INSERT INTO service_categories (slug, name, short_name, tagline, summary, icon_name, display_order) VALUES
('business-registration-incorporation', 'Corporate Formation & Structuring', 'Corporate Formation & Structuring', 'Sound entity foundations for startups, domestic enterprises, and market entrants.', 'Guided entity selection, incorporation documentation, and structural setup to launch your business on a compliant footing.', 'Building2', 1),
('accounting-bookkeeping', 'Accounting & Bookkeeping', 'Accounting & Bookkeeping', 'Disciplined transaction recording, reconciled ledgers, and monthly financial statements.', 'Structured day-to-day bookkeeping, general ledger accounting, bank reconciliations, and monthly financial statements designed for clarity and audit readiness.', 'BookOpenCheck', 2),
('gst-regulatory-compliance', 'GST & Regulatory Compliance', 'GST & Regulatory', 'Disciplined indirect tax compliance and regulatory documentation management.', 'Comprehensive GST registration, periodic return preparation, reconciliation, and regulatory filing support designed to prevent compliance gaps.', 'FileCheck2', 3),
('audit-assurance', 'Audit & Assurance', 'Audit & Assurance', 'Independent risk evaluation, internal controls, and assurance readiness.', 'Objective internal audit reviews, statutory audit readiness, risk assessments, and internal control frameworks conducted in alignment with applicable authorization requirements.', 'ShieldCheck', 4),
('taxation-tax-advisory', 'Taxation & Filing Support', 'Taxation & Filing Support', 'Structured tax planning, compliance, and advisory aligned with applicable law.', 'Comprehensive corporate and individual tax advisory, proactive tax planning, and disciplined filing support tailored to your operating jurisdiction.', 'Landmark', 5)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO services (category_id, slug, name, short_description, display_order)
SELECT id, 'tax-compliance', 'Tax Compliance', 'Ongoing compliance calendars, advance tax tracking, and statutory reporting readiness.', 1 FROM service_categories WHERE slug = 'taxation-tax-advisory'
UNION ALL SELECT id, 'tax-filing-support', 'Tax Filing Support', 'Accurate preparation, reconciliation, and documentation support for periodic and annual tax returns.', 2 FROM service_categories WHERE slug = 'taxation-tax-advisory'
ON CONFLICT (category_id, slug) DO NOTHING;

INSERT INTO services (category_id, slug, name, short_description, display_order)
SELECT id, 'financial-accounting', 'Financial Accounting', 'Recording, classifying and maintaining financial transactions, journal entries, general ledger and trial balance.', 1 FROM service_categories WHERE slug = 'accounting-bookkeeping'
UNION ALL SELECT id, 'bookkeeping-services', 'Bookkeeping Services', 'Daily recording of sales, purchases, expenses, receipts and payments, including transaction categorization and documentation.', 2 FROM service_categories WHERE slug = 'accounting-bookkeeping'
UNION ALL SELECT id, 'bank-account-reconciliation', 'Bank & Account Reconciliation', 'Bank statement matching, ledger reconciliation, discrepancy identification and resolution of unreconciled transactions.', 3 FROM service_categories WHERE slug = 'accounting-bookkeeping'
UNION ALL SELECT id, 'monthly-financial-statements', 'Monthly Financial Statements', 'Preparation of monthly Profit & Loss Statements, Balance Sheets and Cash Flow Statements to present financial position and performance.', 4 FROM service_categories WHERE slug = 'accounting-bookkeeping'
ON CONFLICT (category_id, slug) DO NOTHING;

INSERT INTO services (category_id, slug, name, short_description, display_order)
SELECT id, 'company-formation', 'Company Formation', 'End-to-end coordination for incorporating private limited companies, LLPs, and corporate entities.', 1 FROM service_categories WHERE slug = 'business-registration-incorporation'
UNION ALL SELECT id, 'business-structure-advisory', 'Business Structure Advisory', 'Comparative evaluation of legal structures based on liability, governance, taxation, and capital plans.', 2 FROM service_categories WHERE slug = 'business-registration-incorporation'
UNION ALL SELECT id, 'incorporation-support', 'Incorporation Support', 'Documentation preparation, charter drafting coordination, and post-incorporation setup checklists.', 3 FROM service_categories WHERE slug = 'business-registration-incorporation'
UNION ALL SELECT id, 'startup-registration', 'Startup Registration', 'Dedicated formation and registration workflows tailored to early-stage and venture-backed founders.', 4 FROM service_categories WHERE slug = 'business-registration-incorporation'
ON CONFLICT (category_id, slug) DO NOTHING;

INSERT INTO services (category_id, slug, name, short_description, display_order)
SELECT id, 'gst-registration', 'GST Registration', 'Assessment of registration thresholds, multi-state requirements, and application documentation.', 1 FROM service_categories WHERE slug = 'gst-regulatory-compliance'
UNION ALL SELECT id, 'gst-return-filing', 'GST Return Filing', 'Timely preparation and reconciliation support for periodic indirect tax returns and annual summaries.', 2 FROM service_categories WHERE slug = 'gst-regulatory-compliance'
UNION ALL SELECT id, 'gst-compliance', 'GST Compliance', 'Input tax credit reconciliation, invoicing reviews, and ongoing indirect tax health checks.', 3 FROM service_categories WHERE slug = 'gst-regulatory-compliance'
UNION ALL SELECT id, 'compliance-monitoring', 'Compliance Monitoring', 'Centralized compliance calendars and milestone tracking to mitigate late-filing risks.', 4 FROM service_categories WHERE slug = 'gst-regulatory-compliance'
UNION ALL SELECT id, 'tax-documentation', 'Tax Documentation', 'Organized maintenance of tax invoices, credit notes, working papers, and audit trails.', 5 FROM service_categories WHERE slug = 'gst-regulatory-compliance'
ON CONFLICT (category_id, slug) DO NOTHING;

INSERT INTO services (category_id, slug, name, short_description, display_order)
SELECT id, 'internal-audit', 'Internal Audit', 'Systematic evaluation of operational processes, financial controls, and compliance adherence.', 1 FROM service_categories WHERE slug = 'audit-assurance'
UNION ALL SELECT id, 'statutory-audit', 'Statutory Audit', 'Statutory audit coordination and readiness support (performed by duly licensed practitioners where required).', 2 FROM service_categories WHERE slug = 'audit-assurance'
UNION ALL SELECT id, 'gst-audit', 'GST Audit', 'Comprehensive review of GST returns, input tax credit reconciliations, tax invoices, and annual reconciliation readiness.', 3 FROM service_categories WHERE slug = 'audit-assurance'
UNION ALL SELECT id, 'internal-controls', 'Internal Controls', 'Design and testing of authorization matrices, segregation of duties, and financial safeguards.', 4 FROM service_categories WHERE slug = 'audit-assurance'
ON CONFLICT (category_id, slug) DO NOTHING;

DELETE FROM industries WHERE slug NOT IN (
  'healthcare-life-sciences',
  'technology',
  'supply-chain-manufacturing-logistics',
  'energy-resources',
  'oil-gas',
  'telecommunications-media-entertainment',
  'automotive-transportation'
);

INSERT INTO industries (slug, name, summary, display_order) VALUES
('healthcare-life-sciences', 'Healthcare & Life Sciences', 'Healthcare accounting, financial controls, regulatory documentation, and monthly financial reporting for clinics, diagnostics, and life sciences entities.', 1),
('technology', 'Technology', 'Startup accounting, revenue tracking, monthly financial reporting, and corporate formation for SaaS, IT, and product engineering businesses.', 2),
('supply-chain-manufacturing-logistics', 'Supply Chain, Manufacturing & Logistics', 'Inventory-linked accounting, cost tracking, vendor invoice documentation, and operational financial reporting for industrial and logistics operators.', 3),
('energy-resources', 'Energy & Resources', 'Project cost accounting, financial controls, and regulatory documentation for power, renewables, and natural resource enterprises.', 4),
('oil-gas', 'Oil & Gas', 'Project accounting, cost management, taxation support, and compliance documentation for upstream, midstream, and downstream operators.', 5),
('telecommunications-media-entertainment', 'Telecommunications, Media & Entertainment', 'Revenue accounting, expense management, monthly financial reporting, and compliance support for telecom, digital media, and production firms.', 6),
('automotive-transportation', 'Automotive & Transportation', 'Fleet-related accounting, operational cost tracking, inventory-linked accounting, and financial reporting for mobility, dealership, and transport firms.', 7)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  summary = EXCLUDED.summary,
  display_order = EXCLUDED.display_order;

INSERT INTO blog_categories (slug, name, description) VALUES
('taxation-updates', 'Taxation Updates', 'Direct tax, withholding, and corporate tax briefings'),
('gst-regulatory', 'GST & Regulatory', 'Indirect tax compliance and statutory filing guidance'),
('accounting-governance', 'Accounting & Governance', 'Financial reporting, MIS, and internal control practices'),
('business-structuring', 'Business Structuring', 'Incorporation and entity governance insights')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO website_settings (setting_key, setting_value, setting_group, is_public) VALUES
('brand_name', 'FORZA Financial Services', 'BRAND', TRUE),
('brand_tagline', 'Financial Clarity. Business Confidence.', 'BRAND', TRUE),
('primary_jurisdiction', 'India', 'JURISDICTION', TRUE),
('supported_jurisdictions', 'India (Primary), United States, United Kingdom, United Arab Emirates', 'JURISDICTION', TRUE),
('contact_email', 'syedishaqui097@gmail.com / ajmalmunawari15@gmail.com', 'CONTACT', TRUE),
('contact_phone', '+91 6281057634 / +91 9014810154', 'CONTACT', TRUE),
('whatsapp_number', '916281057634', 'CONTACT', TRUE),
('office_address', 'Registered Office Address — Configurable via Admin Settings', 'CONTACT', TRUE),
('regulatory_disclaimer', 'FORZA Financial Services provides financial consulting, accounting support, and business advisory services. Specific statutory audits, attestations, or regulated filings are performed only where duly authorized under applicable local law or through appropriately licensed professionals.', 'LEGAL', TRUE),
('about_overview', 'FORZA Financial Services is an independent financial consulting and business advisory practice within the FORZA Business Group. We partner with founders, finance leaders, and growing enterprises to bring structure to accounting, clarity to taxation, and discipline to regulatory compliance.', 'ABOUT', TRUE),
('about_mission', 'To deliver structured, transparent, and dependable financial advisory that enables businesses to operate with clarity and confidence.', 'ABOUT', TRUE),
('about_vision', 'To be a trusted financial and regulatory advisory partner for growth-oriented enterprises across India and international markets.', 'ABOUT', TRUE),
('leadership_section_enabled', 'false', 'ABOUT', TRUE)
ON CONFLICT (setting_key) DO NOTHING;

-- Explicit schema & table grants for Supabase service_role and public read roles
GRANT USAGE ON SCHEMA public TO service_role, anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO service_role;
GRANT SELECT ON service_categories, services, service_pages, industries, industry_pages, blog_categories, blog_posts, website_settings, seo_metadata TO anon, authenticated;
