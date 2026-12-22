// Supabase type definitions for Solar Setu
// This is a minimal mock client - replace with createClient(url, anonKey)
// when Vite env vars are configured (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)

// Lead interface shared across the application
export interface Lead {
  id: string;
  name: string;
  mobile: string;
  city: string;
  discom: string;
  monthly_bill: number;
  connected_load?: string;
  requirement: 'epc' | 'consulting' | 'both';
  plan_type?: 'subsidy-assisted' | 'premium-express';
  source: 'homes' | 'business';
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  subsidy_amount?: number | null;
  message?: string;
  created_at: string;
  updated_at: string;
}

// Minimal mock Supabase client
// Usage: supabase.from('leads').select('*').eq('id', leadId).single()
export const supabase = {
  // Auth operations
  auth: {
    signInWithPassword: async (credentials: { email: string; password: string }) => {
      // Mock: auto-login for development
      return { data: { user: { id: 'mock-user', email: credentials.email }, session: null }, error: null };
    },
    signOut: async () => ({ error: null }),
  },

  // Database operations - chaining: .from('table').select().eq().single()
  from: () => ({
    // select().eq().single() pattern
    select: async () => ({
      eq: async (_key: string, _value: any) => ({
        single: async () => ({
          data: { id: 'mock-lead-' + Math.random().toString(36).substring(2, 10), ..._value } as Lead,
          error: null,
        }),
      }),
      // select().single() pattern
      single: async () => ({
        data: {} as Lead,
        error: null,
      }),
    }),
    // insert() pattern
    insert: async (_data: any) => {
      return { error: null, data: {} };
    },
    // update().eq() pattern
    update: async () => ({
      eq: async () => ({ error: null }),
    }),
  }),

  // Insert lead (convenience function)
  insertLead: async (_lead: Omit<Lead, 'id' | 'created_at' | 'updated_at'>) => {
    return { error: null };
  },
};