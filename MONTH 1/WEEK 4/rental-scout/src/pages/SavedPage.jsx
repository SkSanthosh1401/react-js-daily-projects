import { Link } from 'react-router-dom'
import ListingCard from '../components/ListingCard'
import listings from '../data/listings'

function SavedPage({ savedIds, onToggleSaved }) {
  const savedListings = listings.filter((listing) => savedIds.includes(listing.id))

  return (
    <section className="saved-page">
      <div className="saved-heading">
        <span className="eyebrow">Your shortlist</span>
        <h1>Saved homes</h1>
        <p>Keep your favourite rentals together while you compare your options.</p>
      </div>

      {savedListings.length > 0 ? (
        <div className="listing-grid">
          {savedListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} isSaved onToggleSaved={onToggleSaved} />
          ))}
        </div>
      ) : (
        <div className="saved-empty">
          <span>♡</span>
          <h2>No saved homes yet</h2>
          <p>Use the heart button on any listing to add it to your shortlist.</p>
          <Link className="primary-link" to="/">Explore rentals</Link>
        </div>
      )}
    </section>
  )
}

export default SavedPage
