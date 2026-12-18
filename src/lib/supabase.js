import { createClient } from '@supabase/supabase-js'

// no keys = no db, site just uses the sample listings
const env = import.meta.env
const url = env.VITE_SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL
const key = env.VITE_SUPABASE_ANON_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const supabase = url && key ? createClient(url, key) : null
export const PHOTO_BUCKET = 'listing-photos'
