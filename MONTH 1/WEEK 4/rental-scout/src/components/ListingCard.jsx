import { Link } from 'react-router-dom'

function ListingCard({ listing, isSaved, onToggleSaved }) {
  return (
    <article className="listing-card">
      <div className="listing-image-wrap">
        <Link className="listing-image-link" to={`/rentals/${listing.id}`} aria-label={`View ${listing.title}`}>
          <img className="listing-image" src={listing.image} alt={listing.title} />
        </Link>
        <span className="listing-type">{listing.type}</span>
        <button className={`save-button ${isSaved ? 'saved' : ''}`} type="button" onClick={() => onToggleSaved(listing.id)} aria-label={isSaved ? `Remove ${listing.title} from saved homes` : `Save ${listing.title}`} aria-pressed={isSaved}>
          {isSaved ? '♥' : '♡'}
        </button>
      </div>
      <div className="listing-body">
        <Link className="listing-link" to={`/rentals/${listing.id}`}>
        <div className="listing-topline">
          <h3>{listing.title}</h3>
          <span className="price">₹{listing.price.toLocaleString('en-IN')}<small>/mo</small></span>
        </div>
        <p className="location">{listing.location}</p>
        <div className="listing-meta"><span>{listing.beds} beds</span><span>{listing.baths} baths</span><span>{listing.area} sq.ft</span></div>
        </Link>
      </div>
    </article>
  )
}

export default ListingCard
