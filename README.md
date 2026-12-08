# FORZA Financial Services

Enterprise website, client enquiry platform, and Admin CMS for **FORZA Financial Services** — built with **Next.js (App Router, JavaScript)**, **Tailwind CSS**, **Next.js Serverless Route Handlers**, and **Supabase** for cloud PostgreSQL + Row Level Security (RLS), deployable directly to **Vercel**.

## Architecture

- **Frontend & Serverless APIs:** Next.js App Router (`src/app/**` & `src/app/api/**`), React, JavaScript (no TypeScript), Tailwind CSS, Lucide Icons.
- **Database & RLS:** Managed cloud PostgreSQL via **Supabase** (`supabase-schema.sql`), accessed exclusively from server-side code (`src/lib/supabaseServer.js`) using `SUPABASE_SERVICE_ROLE_KEY`. Sensitive tables (`enquiries`, `enquiry_activities`, `admin_users`, `media_assets`) have zero public RLS policies.
- **Authentication:** Stateless HMAC-SHA256 signed `HttpOnly` session cookies (`src/lib/auth.js`) with role-based permissions (`SUPER_ADMIN`, `ADVISOR`, `CONTENT_EDITOR`).
- **Email Notifications:** Serverless email alerts on new enquiries via **Resend** (`RESEND_API_KEY`) or **Nodemailer SMTP** (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`).
- **Hosting:** Single-project deployment on **Vercel** — no separate Java backend, no Docker, and no local SQL server required.

## Local Development Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your Supabase, Admin, and Email keys.
3. **Initialize Supabase Cloud Database (one-time):**
   Run `supabase-schema.sql` in your Supabase project's **SQL Editor** to create all tables, enable Row Level Security (RLS), and seed the 6 service divisions, 37 sub-services, 9 industries, and configurable settings.
4. **Start local dev server:**
   ```bash
   npm run dev
   ```
   - Public site: `http://localhost:3000`
   - Admin Portal: `http://localhost:3000/admin/login`

## Vercel Deployment

1. Import this repository/directory into **Vercel**.
2. Add all variables from `.env.example` in **Vercel Project Settings -> Environment Variables**.
3. Deploy — Next.js pages and `/api/**` serverless route handlers deploy together automatically.
