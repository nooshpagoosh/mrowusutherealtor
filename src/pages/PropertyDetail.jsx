import { Link, useParams } from 'react-router-dom'
import { formatPrice } from '../data/listings.js'
import { useListings } from '../data/useListings.js'
import './PropertyDetail.css'

export default function PropertyDetail() {
  const { id } = useParams()
  const { listings, loading } = useListings()
  const l = listings.find((x) => x.id === id)

  if (loading) return <section className="section container detail-missing"><p>Loading&hellip;</p></section>

  if (!l) {
    return (
      <section className="section container detail-missing">
        <h1>That home isn&rsquo;t available.</h1>
        <Link to="/properties" className="text-link">Back to properties &rarr;</Link>
      </section>
    )
  }

  return (
    <>
      <section className="detail-hero">
        <img src={l.image} alt={`${l.type} in ${l.area}`} />
        <div className="detail-hero__overlay" />
        <div className="container detail-hero__content">
          <p className="eyebrow">{l.status}</p>
          <h1>{l.street}</h1>
          <p className="detail-hero__city">{l.area}, Virginia</p>
          <p className="detail-hero__price">{formatPrice(l)}</p>
          <p className="detail-hero__specs">
            {l.beds} BD &nbsp;&middot;&nbsp; {l.baths} BA &nbsp;&middot;&nbsp; {l.sqft.toLocaleString()} SF
          </p>
          <Link to="/contact" className="btn btn-gold">Schedule a Private Tour</Link>
        </div>
      </section>

      <section className="section">
        <div className="container detail-grid">
          <div>
            <h2>Overview</h2>
            {l.description ? (
              l.description.split(/\n+/).map((para, i) => <p key={i} className="detail-text">{para}</p>)
            ) : (
              <p className="detail-text">
                A beautifully kept {l.type.toLowerCase()} home in {l.area}, with light-filled living spaces, a
                thoughtful layout and easy access to the best of Northern Virginia.
              </p>
            )}
            <div className="detail-facts">
              <div><span>Type</span><strong>{l.type}</strong></div>
              <div><span>Year built</span><strong>{l.year || '—'}</strong></div>
              <div><span>Bedrooms</span><strong>{l.beds}</strong></div>
              <div><span>Bathrooms</span><strong>{l.baths}</strong></div>
              <div><span>Square feet</span><strong>{l.sqft.toLocaleString()}</strong></div>
            </div>
            <div className="detail-gallery">
              {l.gallery.slice(1).map((src) => <img key={src} src={src} alt="" loading="lazy" />)}
            </div>
          </div>
          <aside className="detail-agent">
            <img src="/philip-owusu.jpg" alt="Philip Owusu" />
            <p className="detail-agent__name">Philip Owusu</p>
            <p className="detail-agent__role">Realtor &middot; Northern Virginia</p>
            <p>Interested in this home? I&rsquo;d love to show it to you.</p>
            <Link to="/contact" className="btn btn-gold">Contact Philip</Link>
          </aside>
        </div>
        <div className="container">
          <Link to="/properties" className="text-link">&larr; Back to all properties</Link>
        </div>
      </section>
    </>
  )
}
