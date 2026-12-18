import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AREAS, HOME_TYPES, STATUSES, formatPrice } from '../data/listings.js'
import { useListings } from '../data/useListings.js'
import '../components/ListingCard.css'
import './Properties.css'

const PRICE_STEPS = {
  sale: [300000, 400000, 500000, 600000, 750000, 1000000, 1250000, 1500000, 2000000, 2500000, 3000000, 4000000],
  rent: [1500, 2000, 2500, 3000, 3500, 4000, 5000, 6000],
}
const money = (n) =>
  n >= 1000000 ? `$${+(n / 1000000).toFixed(2)}M` : n >= 10000 ? `$${n / 1000}K` : `$${n.toLocaleString()}`

const EMPTY = { status: '', area: '', min: '', max: '', type: '', beds: '', baths: '' }

function Filter({ label, value, onChange, children }) {
  return (
    <label className="filter">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>{children}</select>
    </label>
  )
}

export default function Properties() {
  const [params] = useSearchParams()
  const { listings: LISTINGS, loading } = useListings()
  const areas = [...new Set([...AREAS, ...LISTINGS.map((l) => l.area).filter(Boolean)])].sort()
  const [f, setF] = useState(() => ({ ...EMPTY, area: params.get('area') ? params.get('area') : '' }))
  const [sort, setSort] = useState('newest')
  const set = (key) => (value) => setF((prev) => ({ ...prev, [key]: value }))
  const rent = f.status === 'For Rent'
  const steps = PRICE_STEPS[rent ? 'rent' : 'sale']
  const per = rent ? '/mo' : ''

  const shown = LISTINGS
    .filter((l) => !f.status || l.status === f.status)
    .filter((l) => !f.area || l.area === f.area)
    .filter((l) => !f.min || l.price >= +f.min)
    .filter((l) => !f.max || l.price <= +f.max)
    .filter((l) => !f.type || l.type === f.type)
    .filter((l) => !f.beds || l.beds >= +f.beds)
    .filter((l) => !f.baths || l.baths >= +f.baths)
    .sort((a, b) =>
      sort === 'low' ? a.price - b.price
      : sort === 'high' ? b.price - a.price
      : sort === 'size' ? b.sqft - a.sqft
      : 0)

  const active = Object.values(f).some(Boolean)

  return (
    <>
      <section className="props-hero">
        <div className="container">
          <p className="eyebrow">Properties</p>
          <h1>Find your next home.</h1>

          <div className="filters">
            <Filter label="Status" value={f.status} onChange={(v) => setF((p) => ({ ...p, status: v, min: '', max: '' }))}>
              <option value="">All properties</option>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </Filter>
            <Filter label="Location" value={f.area} onChange={set('area')}>
              <option value="">All areas</option>
              {areas.map((a) => <option key={a}>{a}</option>)}
            </Filter>
            <Filter label="Min price" value={f.min} onChange={set('min')}>
              <option value="">No min</option>
              {steps.map((p) => <option key={p} value={p}>{money(p)}{per}</option>)}
            </Filter>
            <Filter label="Max price" value={f.max} onChange={set('max')}>
              <option value="">No max</option>
              {steps.map((p) => <option key={p} value={p}>{money(p)}{per}</option>)}
            </Filter>
            <Filter label="Home type" value={f.type} onChange={set('type')}>
              <option value="">All types</option>
              {HOME_TYPES.map((t) => <option key={t}>{t}</option>)}
            </Filter>
            <Filter label="Bedrooms" value={f.beds} onChange={set('beds')}>
              <option value="">Any</option>
              {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+</option>)}
            </Filter>
            <Filter label="Bathrooms" value={f.baths} onChange={set('baths')}>
              <option value="">Any</option>
              {[1, 1.5, 2, 3, 4].map((n) => <option key={n} value={n}>{n}+</option>)}
            </Filter>
          </div>

        </div>
      </section>

      <section className="section props-results">
        <div className="container">
          <div className="results-bar">
            <p>
              {shown.length} {shown.length === 1 ? 'home' : 'homes'}
              {active && <button className="results-bar__clear" onClick={() => setF(EMPTY)}>Clear filters</button>}
            </p>
            <label className="results-bar__sort">
              Sort
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="newest">Newest</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
                <option value="size">Square feet</option>
              </select>
            </label>
          </div>

          {loading ? (
            <p className="props-empty">Loading homes&hellip;</p>
          ) : shown.length ? (
            <div className="props-grid">
              {shown.map((l) => (
                <Link key={l.id} to={`/properties/${l.id}`} className="listing-card">
                  <div className="listing-card__image-wrap">
                    <img src={l.image} alt={`${l.type} in ${l.area}`} loading="lazy" />
                    {l.status !== 'For Sale' && <span className="props-tag">{l.status}</span>}
                  </div>
                  <div className="listing-card__body">
                    <p className="listing-card__city">{l.area}, Virginia &middot; {l.type}</p>
                    <p className="listing-card__price">{formatPrice(l)}</p>
                    <p className="listing-card__specs">
                      {l.beds} BD &nbsp;&middot;&nbsp; {l.baths} BA &nbsp;&middot;&nbsp; {l.sqft.toLocaleString()} SF
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="props-empty">No homes match those filters right now. Try widening your search.</p>
          )}

          <p className="props-note">
            Looking for something specific? <Link to="/contact">Tell me what you need</Link> and I&rsquo;ll
            send you homes that match, including ones not yet on the market.
          </p>
        </div>
      </section>
    </>
  )
}
