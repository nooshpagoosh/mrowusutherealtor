import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { LISTINGS } from './listings.js'

// Turns a database row into the shape the pages use.
export const fromRow = (r) => ({
  id: String(r.id),
  status: r.status,
  area: r.area,
  street: r.street,
  type: r.type,
  price: Number(r.price) || 0,
  beds: Number(r.beds) || 0,
  baths: Number(r.baths) || 0,
  sqft: Number(r.sqft) || 0,
  year: r.year,
  description: r.description || '',
  image: r.image || (r.gallery && r.gallery[0]) || '/images/inspo/house-modern.jpg',
  gallery: r.gallery && r.gallery.length ? r.gallery : [r.image].filter(Boolean),
  featured: !!r.featured,
})

let cache = null

// Live listings from the dashboard. Falls back to the sample listings when the
// database is not connected yet.
export function useListings() {
  const [state, setState] = useState(() =>
    cache ? { listings: cache, loading: false } : { listings: supabase ? [] : LISTINGS, loading: !!supabase },
  )

  useEffect(() => {
    if (!supabase) return
    let alive = true
    supabase
      .from('listings')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!alive) return
        const listings = error ? LISTINGS : data.map(fromRow)
        if (!error) cache = listings
        setState({ listings, loading: false })
      })
    return () => { alive = false }
  }, [])

  return state
}
