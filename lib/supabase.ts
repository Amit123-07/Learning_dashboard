import { createClient } from '@supabase/supabase-js'

// Server-side client (used in Server Components)
export function createServerClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase environment variables. Check .env.local')
  }

  return createClient(supabaseUrl, supabaseKey)
}
