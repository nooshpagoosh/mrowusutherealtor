import { Link } from 'react-router-dom'
import './ListingCard.css'

export default function ListingCard({ id = '1', image, city, price, beds, baths, sqft }) {
  return (
    <Link to={`/properties/${id}`} className="listing-card">
      <div className="listing-card__image-wrap">
        <img src={image} alt={`Home for sale in ${city}`} loading="lazy" />
      </div>
      <div className="listing-card__body">
        <p className="listing-card__city">{city}</p>
        <p className="listing-card__price">{price}</p>
        <p className="listing-card__specs">
          {beds} BD &nbsp;&middot;&nbsp; {baths} BA &nbsp;&middot;&nbsp; {sqft} SF
        </p>
      </div>
    </Link>
  )
}
