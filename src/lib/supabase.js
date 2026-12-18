import { createClient } from '@supabase/supabase-js'

// Filled in from environment variables (set in Vercel, or a local .env file).
// When they are missing the site still works and shows the sample listings.
const env = import.meta.env
const url = env.VITE_SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL
const key = env.VITE_SUPABASE_ANON_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const supabase = url && key ? createClient(url, key) : null
export const PHOTO_BUCKET = 'listing-photos'
