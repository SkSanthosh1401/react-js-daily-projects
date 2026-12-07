import { Link, useParams } from 'react-router-dom'
import listings from '../data/listings'

function RentalDetailPage({ savedIds, onToggleSaved }) {
  const { rentalId } = useParams()
  const rental = listings.find((listing) => listing.id === Number(rentalId))

  if (!rental) {
    return (
      <section className="page-message">
        <span className="eyebrow">404 · Home not found</span>
        <h1>This rental is unavailable.</h1>
        <p>The link may be incorrect or the property may no longer be listed.</p>
        <Link className="primary-link" to="/">Back to all homes</Link>
      </section>
    )
  }

  const amenities = rental.amenities ?? ['Move-in ready', 'Verified listing', 'Good connectivity', 'Secure building']
  const description = rental.description ?? `A thoughtfully selected ${rental.type.toLowerCase()} in ${rental.location}, with comfortable rooms and easy access to everyday essentials.`
  const isSaved = savedIds.includes(rental.id)

  return (
    <section className="detail-page">
      <Link className="back-link" to="/">← Back to browse</Link>
      <div className="detail-hero">
        <img src={rental.image} alt={rental.title} />
        <div className="detail-summary">
          <span className="eyebrow">{rental.type} · Available now</span>
          <h1>{rental.title}</h1>
          <p className="detail-location">{rental.location}</p>
          <div className="detail-facts">
            <span><strong>{rental.beds}</strong> bedrooms</span>
            <span><strong>{rental.baths}</strong> bathrooms</span>
            <span><strong>{rental.area}</strong> sq.ft</span>
          </div>
          <div className="detail-price">₹{rental.price.toLocaleString('en-IN')} <small>per month</small></div>
          <div className="detail-actions">
            <Link className="inquiry-button" to={`/rentals/${rental.id}/inquire`}>Ask about this home</Link>
            <button className={`detail-save-button ${isSaved ? 'saved' : ''}`} type="button" onClick={() => onToggleSaved(rental.id)}>{isSaved ? '♥ Saved' : '♡ Save home'}</button>
          </div>
        </div>
      </div>
      <div className="detail-content">
        <div>
          <span className="eyebrow">The space</span>
          <h2>A comfortable place to call home</h2>
          <p>{description}</p>
        </div>
        <aside className="amenities-card">
          <h2>What this place offers</h2>
          <ul>{amenities.map((amenity) => <li key={amenity}>✓ {amenity}</li>)}</ul>
        </aside>
      </div>
    </section>
  )
}

export default RentalDetailPage
