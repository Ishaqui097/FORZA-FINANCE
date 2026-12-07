import { createClient } from '@supabase/supabase-js';

let cachedAdminClient = null;

export function isSupabaseConfigured() {
  return Boolean(process.env.SUPABASE_URL?.trim() && process.env.SUPABASE_SERVICE_ROLE_KEY?.trim());
}

/**
 * Server-only Supabase client using the Service Role key.
 * NEVER import this file in Client Components ('use client').
 */
export function getSupabaseAdmin() {
  if (!isSupabaseConfigured()) {
    return null;
  }
  if (!cachedAdminClient) {
    cachedAdminClient = createClient(
      process.env.SUPABASE_URL.trim(),
      process.env.SUPABASE_SERVICE_ROLE_KEY.trim(),
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );
  }
  return cachedAdminClient;
}
