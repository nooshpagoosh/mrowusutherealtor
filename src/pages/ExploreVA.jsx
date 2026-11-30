import { useState } from 'react'
import { Link } from 'react-router-dom'
import './ExploreVA.css'

// Placeholder photos from Wikimedia Commons (credited at the bottom of the page).
// To use your own photo, put it in /public/images and set photo: '/images/your-photo.jpg'.
const commons = (file) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=1200`

const HERO = {
  photo: commons('Great Falls Park Potomac River 02.jpg'),
  fallback: '/images/inspo/hood-greatfalls.jpg',
}

const AREAS = [
  {
    name: 'Alexandria',
    blurb: 'Cobblestone streets, historic rowhouses and a lively waterfront in Old Town, with quick access to DC.',
    tags: ['Historic charm', 'Waterfront', 'Walkable'],
    photo: commons('700 block King Street, Old Town Alexandria, Virginia (14311112599).jpg'),
    fallback: '/images/inspo/hood-alexandria.jpg',
    file: '700 block King Street, Old Town Alexandria, Virginia (14311112599).jpg',
  },
  {
    name: 'Arlington',
    blurb: 'Urban living just across the river from DC, with Metro access, great restaurants and leafy neighborhoods.',
    tags: ['Metro access', 'Urban', 'Dining'],
    photo: commons('Rosslyn, Arlington, Virginia.jpg'),
    fallback: '/images/inspo/hood-arlington.jpg',
    file: 'Rosslyn, Arlington, Virginia.jpg',
  },
  {
    name: 'Ashburn',
    blurb: 'Newer communities with space to grow, top-rated schools, trails and amenities in the heart of Loudoun County.',
    tags: ['Newer homes', 'Family friendly', 'Amenities'],
    photo: commons('Ashburn Village VA 20147 Ringold.JPG'),
    fallback: '/images/inspo/hood-loudoun.jpg',
    file: 'Ashburn Village VA 20147 Ringold.JPG',
  },
  {
    name: 'Fairfax',
    blurb: 'A central location with a historic downtown, George Mason University and a wide range of homes.',
    tags: ['Central', 'Variety of homes', 'Historic downtown'],
    photo: commons('Old Town Hall (Fairfax, Virginia) (53890424273).jpg'),
    fallback: '/images/inspo/hood-fairfax.jpg',
    file: 'Old Town Hall (Fairfax, Virginia) (53890424273).jpg',
  },
  {
    name: 'Falls Church',
    blurb: 'A small city with a tight-knit feel, local shops and restaurants, and easy commutes in every direction.',
    tags: ['Small-town feel', 'Local shops', 'Commuter friendly'],
    photo: commons('Thefallschurch.JPG'),
    fallback: '/images/inspo/hood-fallschurch.jpg',
    file: 'Thefallschurch.JPG',
  },
  {
    name: 'McLean',
    blurb: 'Quiet, tree-lined streets and luxury estates, minutes from Tysons, the Potomac and Washington, DC.',
    tags: ['Luxury', 'Estates', 'Near Tysons'],
    photo: commons('Salona, McLean, Virginia.jpg'),
    fallback: '/images/inspo/hood-mclean.jpg',
    file: 'Salona, McLean, Virginia.jpg',
  },
]

function Photo({ src, fallback, alt, className }) {
  const [url, setUrl] = useState(src)
  return (
    <img
      className={className}
      src={url}
      alt={alt}
      loading="lazy"
      onError={() => url !== fallback && setUrl(fallback)}
    />
  )
}

export default function ExploreVA() {
  return (
    <>
      <section className="explore-hero">
        <Photo src={HERO.photo} fallback={HERO.fallback} alt="Great Falls Park, Virginia" className="explore-hero__img" />
        <div className="explore-hero__overlay" />
        <div className="container explore-hero__content">
          <p className="eyebrow">Explore VA</p>
          <h1>Discover Northern Virginia.</h1>
          <p>
            From historic Old Town streets to new communities in Loudoun County, here are the
            areas I know and love.
          </p>
        </div>
      </section>

      <section className="section explore">
        <div className="container explore__grid">
          {AREAS.map((a) => (
            <article key={a.name} className="area-card">
              <div className="area-card__photo">
                <Photo src={a.photo} fallback={a.fallback} alt={`${a.name}, Virginia`} />
              </div>
              <div className="area-card__body">
                <h2>{a.name}</h2>
                <p>{a.blurb}</p>
                <ul className="area-card__tags">
                  {a.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <Link to={`/properties?area=${encodeURIComponent(a.name)}`} className="text-link">
                  See homes in {a.name} &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="container explore__cta">
          <h2>Not sure where to start?</h2>
          <p>Tell me what matters most to you and I&rsquo;ll help you find the right neighborhood.</p>
          <Link to="/contact" className="btn btn-gold">Contact Philip</Link>
        </div>

        <p className="container explore__credits">
          Photos: Wikimedia Commons (
          {[{ name: 'Great Falls', file: 'Great Falls Park Potomac River 02.jpg' }, ...AREAS].map((a, i) => (
            <span key={a.name}>
              {i > 0 && ', '}
              <a href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(a.file.replace(/ /g, '_'))}`} target="_blank" rel="noreferrer">{a.name}</a>
            </span>
          ))}
          ). Placeholder images, to be replaced.
        </p>
      </section>
    </>
  )
}
