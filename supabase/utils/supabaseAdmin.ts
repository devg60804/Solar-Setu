// Admin Supabase client for server-side operations
// Uses service_role key for bypassing RLS

import { createClient } from '@supabase/supabase-js';

// This should use the SUPABASE_SERVICE_ROLE_KEY environment variable
export const supabaseAdmin = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);